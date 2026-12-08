import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { openDb } from "./db.ts";
import { storeMedia, deleteMedia, setPoster } from "./media.ts";
import {
  allProjects, allJobs, createProject, updateProject, deleteProject, getProject, listProjects,
  createJob, updateJob, deleteJob, getJob, listJobs, ContentError,
} from "./content.ts";
import { projects as seedProjects } from "../../config/projects.ts";
import { jobs as seedJobs } from "../../config/jobs.ts";

function fresh() {
  const dir = mkdtempSync(join(tmpdir(), "gcc-c-"));
  process.env.DATA_DIR = dir;
  return openDb(dir);
}
const jpg = () => sharp({ create: { width: 8, height: 6, channels: 3, background: "#4a7" } }).jpeg().toBuffer();
const mp4 = () => Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from("ftypmp42"), Buffer.alloc(40)]);
const input = (mediaId: string) => ({
  mediaId, kind: "slope" as const,
  titleEn: "Slope cutting", titleMs: "Potong cerun", bodyEn: "Cut the grass.", bodyMs: "Potong rumput.",
});

test("with nothing added, allProjects and allJobs equal the hard-coded content", () => {
  const db = fresh();
  assert.deepEqual(allProjects(db), seedProjects);
  assert.deepEqual(allJobs(db), seedJobs);
});
test("an added project comes first and the hard-coded ones follow", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: await jpg() });
  const id = createProject(db, { ...input(m.id), area: "Shah Alam" });
  const all = allProjects(db);
  assert.equal(all.length, seedProjects.length + 1);
  assert.deepEqual(all.slice(1), seedProjects);
  assert.equal(all[0].id, `db-${id}`);
  assert.equal(all[0].image, `/uploads/${m.file}`);
  assert.equal(all[0].title.ms, "Potong cerun");
  assert.equal(all[0].area, "Shah Alam");
  assert.equal(all[0].video, undefined);
});
test("a video project exposes the video and its cover", async () => {
  const db = fresh();
  const v = await storeMedia(db, { bytes: mp4() });
  const cover = await storeMedia(db, { bytes: await jpg() });
  createProject(db, input(v.id));
  assert.deepEqual(allProjects(db)[0].video, { src: `/uploads/${v.file}` });
  assert.equal(allProjects(db)[0].image, "");
  setPoster(db, v.id, cover.id);
  assert.deepEqual(allProjects(db)[0].video, { src: `/uploads/${v.file}`, poster: `/uploads/${cover.file}` });
  assert.equal(allProjects(db)[0].image, `/uploads/${cover.file}`);
});
test("createProject rejects a missing Malay title, an unknown media id and a bad kind", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: await jpg() });
  assert.throws(() => createProject(db, { ...input(m.id), titleMs: " " }), (e: unknown) => e instanceof ContentError && "titleMs" in e.fields);
  assert.throws(() => createProject(db, input("0000000000000000")), (e: unknown) => e instanceof ContentError && "mediaId" in e.fields);
  assert.throws(() => createProject(db, { ...input(m.id), kind: "nope" as never }), (e: unknown) => e instanceof ContentError && "kind" in e.fields);
  assert.throws(() => createProject(db, { ...input(m.id), titleEn: "x".repeat(121) }), (e: unknown) => e instanceof ContentError && "titleEn" in e.fields);
  assert.equal(listProjects(db).length, 0);
});
test("updateProject and deleteProject; the media can be deleted afterwards", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: await jpg() });
  const id = createProject(db, input(m.id));
  updateProject(db, id, { ...input(m.id), titleEn: "Renamed" });
  assert.equal(getProject(db, id)?.titleEn, "Renamed");
  assert.deepEqual(deleteMedia(db, m.id), { ok: false, reason: "in_use" });
  deleteProject(db, id);
  assert.equal(getProject(db, id), null);
  assert.deepEqual(deleteMedia(db, m.id), { ok: true });
});
test("an added job shows both photos with their sizes; the seed jobs follow", async () => {
  const db = fresh();
  const b = await storeMedia(db, { bytes: await jpg(), altEn: "Before alt", altMs: "Sebelum alt" });
  const a = await storeMedia(db, { bytes: await jpg() });
  const id = createJob(db, { beforeId: b.id, afterId: a.id, titleEn: "Backyard", titleMs: "Belakang", bodyEn: "Done.", bodyMs: "Siap." });
  const all = allJobs(db);
  assert.deepEqual(all.slice(1), seedJobs);
  assert.equal(all[0].id, `db-${id}`);
  assert.equal(all[0].before.src, `/uploads/${b.file}`);
  assert.equal(all[0].before.alt.ms, "Sebelum alt");
  assert.deepEqual([all[0].before.width, all[0].before.height], [8, 6]);
  assert.ok(all[0].after.alt.en.length > 0, "falls back to the title when no description is set");
});
test("createJob rejects a video as a photo", async () => {
  const db = fresh();
  const v = await storeMedia(db, { bytes: mp4() });
  const i = await storeMedia(db, { bytes: await jpg() });
  assert.throws(
    () => createJob(db, { beforeId: v.id, afterId: i.id, titleEn: "a", titleMs: "b", bodyEn: "c", bodyMs: "d" }),
    (e: unknown) => e instanceof ContentError && "beforeId" in e.fields,
  );
});
test("updateJob and deleteJob", async () => {
  const db = fresh();
  const b = await storeMedia(db, { bytes: await jpg() });
  const a = await storeMedia(db, { bytes: await jpg() });
  const base = { beforeId: b.id, afterId: a.id, titleEn: "T", titleMs: "T", bodyEn: "B", bodyMs: "B" };
  const id = createJob(db, base);
  updateJob(db, id, { ...base, titleEn: "New" });
  assert.equal(getJob(db, id)?.titleEn, "New");
  assert.equal(listJobs(db).length, 1);
  deleteJob(db, id);
  assert.equal(getJob(db, id), null);
});
