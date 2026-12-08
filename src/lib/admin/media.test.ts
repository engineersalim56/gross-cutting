import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { openDb } from "./db.ts";
import { uploadsDir } from "./paths.ts";
import { sniffMedia, processImage, storeMedia, deleteMedia, resolveUploadPath, UploadError, listMedia, updateMediaAlt, setPoster } from "./media.ts";

function fresh() {
  const dir = mkdtempSync(join(tmpdir(), "gcc-m-"));
  process.env.DATA_DIR = dir;
  return openDb(dir);
}
const raw = (format: "jpeg" | "png" | "webp", w = 4, h = 4) =>
  sharp({ create: { width: w, height: h, channels: 3, background: "#4a7" } })[format]().toBuffer();
const mp4 = () => Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from("ftypmp42"), Buffer.alloc(40)]);
const webm = () => Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(40)]);

test("sniffMedia identifies real images and videos by their bytes", async () => {
  assert.equal(sniffMedia(await raw("jpeg")), "jpeg");
  assert.equal(sniffMedia(await raw("png")), "png");
  assert.equal(sniffMedia(await raw("webp")), "webp");
  assert.equal(sniffMedia(mp4()), "mp4");
  assert.equal(sniffMedia(webm()), "webm");
});
test("sniffMedia rejects html, svg, text and empty input", () => {
  assert.equal(sniffMedia(Buffer.from("<html><script>alert(1)</script>")), null);
  assert.equal(sniffMedia(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>')), null);
  assert.equal(sniffMedia(Buffer.from("hello")), null);
  assert.equal(sniffMedia(Buffer.alloc(0)), null);
});
test("processImage shrinks to 2000px max, outputs webp, keeps small images small", async () => {
  const big = await processImage(await raw("jpeg", 3000, 1500));
  assert.equal(big.width, 2000);
  assert.equal(big.height, 1000);
  assert.equal(sniffMedia(big.buf), "webp");
  const small = await processImage(await raw("png", 40, 30));
  assert.deepEqual([small.width, small.height], [40, 30]);
});
test("storeMedia saves a png as webp with a random id and a db row", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: await raw("png"), altEn: "Lawn", altMs: "Rumput" });
  assert.equal(m.kind, "image");
  assert.match(m.id, /^[a-f0-9]{16}$/);
  assert.equal(m.file, `${m.id}.webp`);
  assert.ok(existsSync(join(uploadsDir(), m.file)));
  const row = db.prepare("SELECT alt_en, alt_ms, kind FROM media WHERE id = ?").get(m.id) as { alt_en: string; alt_ms: string; kind: string };
  assert.deepEqual({ ...row }, { alt_en: "Lawn", alt_ms: "Rumput", kind: "image" });
});
test("storeMedia keeps an mp4 as is", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: mp4() });
  assert.equal(m.kind, "video");
  assert.equal(m.file, `${m.id}.mp4`);
});
test("storeMedia rejects html named like an image and writes nothing", async () => {
  const db = fresh();
  await assert.rejects(storeMedia(db, { bytes: Buffer.from("<html></html>") }), (e: unknown) => e instanceof UploadError && e.code === "type");
  assert.deepEqual(readdirSync(uploadsDir()), []);
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM media").get() as { n: number }).n, 0);
});
test("storeMedia rejects empty, oversize image and oversize video", async () => {
  const db = fresh();
  await assert.rejects(storeMedia(db, { bytes: Buffer.alloc(0) }), (e: unknown) => e instanceof UploadError && e.code === "empty");
  const bigImage = Buffer.concat([await raw("jpeg"), Buffer.alloc(16 * 1024 * 1024)]);
  await assert.rejects(storeMedia(db, { bytes: bigImage }), (e: unknown) => e instanceof UploadError && e.code === "too_large");
  const bigVideo = Buffer.concat([mp4(), Buffer.alloc(2000)]);
  await assert.rejects(storeMedia(db, { bytes: bigVideo, maxVideoBytes: 1000 }), (e: unknown) => e instanceof UploadError && e.code === "too_large");
});
test("storeMedia rejects a corrupt file that only starts like a jpeg", async () => {
  const db = fresh();
  const fake = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from("not really an image")]);
  await assert.rejects(storeMedia(db, { bytes: fake }), (e: unknown) => e instanceof UploadError && e.code === "type");
  assert.deepEqual(readdirSync(uploadsDir()), []);
});
test("deleteMedia refuses media used by a project and deletes unused media", async () => {
  const db = fresh();
  const m = await storeMedia(db, { bytes: await raw("jpeg") });
  db.prepare("INSERT INTO projects (media_id, kind, title_en, title_ms, body_en, body_ms, created_at) VALUES (?, 'hedge','a','b','c','d',1)").run(m.id);
  assert.deepEqual(deleteMedia(db, m.id), { ok: false, reason: "in_use" });
  assert.ok(existsSync(join(uploadsDir(), m.file)));
  db.prepare("DELETE FROM projects").run();
  assert.deepEqual(deleteMedia(db, m.id), { ok: true });
  assert.equal(existsSync(join(uploadsDir(), m.file)), false);
});
test("deleteMedia refuses media used as a video poster", async () => {
  const db = fresh();
  const poster = await storeMedia(db, { bytes: await raw("jpeg") });
  const video = await storeMedia(db, { bytes: mp4() });
  db.prepare("UPDATE media SET poster_id = ? WHERE id = ?").run(poster.id, video.id);
  assert.deepEqual(deleteMedia(db, poster.id), { ok: false, reason: "in_use" });
});
test("resolveUploadPath only accepts a single generated file name", () => {
  fresh();
  assert.equal(resolveUploadPath(["..", "app.db"]), null);
  assert.equal(resolveUploadPath(["..%2fapp.db"]), null);
  assert.equal(resolveUploadPath(["a/b.webp"]), null);
  assert.equal(resolveUploadPath(["abc.webp"]), null);
  assert.equal(resolveUploadPath(["0123456789abcdef.svg"]), null);
  assert.equal(resolveUploadPath(["0123456789abcdef.webp", "x"]), null);
  assert.equal(resolveUploadPath(["0123456789abcdef.webp"]), join(uploadsDir(), "0123456789abcdef.webp"));
});

test("listMedia returns camelCase rows, newest first", async () => {
  const db = fresh();
  const a = await storeMedia(db, { bytes: await raw("jpeg"), altEn: "A", altMs: "AM" });
  const b = await storeMedia(db, { bytes: mp4() });
  const rows = listMedia(db);
  assert.deepEqual(rows.map((r) => r.id), [b.id, a.id]);
  assert.equal(rows[1].altEn, "A");
  assert.equal(rows[1].altMs, "AM");
  assert.equal(rows[1].kind, "image");
  assert.equal(rows[0].posterId, null);
  assert.equal(typeof rows[1].bytes, "number");
});
test("updateMediaAlt changes both alt texts and trims to 200 characters", async () => {
  const db = fresh();
  const a = await storeMedia(db, { bytes: await raw("jpeg") });
  updateMediaAlt(db, a.id, "  New EN ", "x".repeat(300));
  const row = listMedia(db)[0];
  assert.equal(row.altEn, "New EN");
  assert.equal(row.altMs.length, 200);
});
test("setPoster accepts an image for a video, rejects other combinations", async () => {
  const db = fresh();
  const img = await storeMedia(db, { bytes: await raw("jpeg") });
  const img2 = await storeMedia(db, { bytes: await raw("png") });
  const vid = await storeMedia(db, { bytes: mp4() });
  assert.equal(setPoster(db, vid.id, img.id), true);
  assert.equal(listMedia(db).find((r) => r.id === vid.id)?.posterId, img.id);
  assert.equal(setPoster(db, vid.id, vid.id), false);
  assert.equal(setPoster(db, img2.id, img.id), false);
  assert.equal(setPoster(db, vid.id, null), true);
  assert.equal(listMedia(db).find((r) => r.id === vid.id)?.posterId, null);
});
