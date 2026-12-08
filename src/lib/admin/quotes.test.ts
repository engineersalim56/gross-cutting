import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";
import { openDb } from "./db.ts";
import { uploadsDir } from "./paths.ts";
import { countQuotesSince, deleteQuote, getQuote, listQuotes, markQuoteForwarded, saveQuote, setQuoteStatus } from "./quotes.ts";
import { deleteMedia } from "./media.ts";

function fresh() {
  const dir = mkdtempSync(join(tmpdir(), "gcc-q-"));
  process.env.DATA_DIR = dir;
  return openDb(dir);
}
const jpegUrl = async () =>
  "data:image/jpeg;base64," + (await sharp({ create: { width: 8, height: 8, channels: 3, background: "#4a7" } }).jpeg().toBuffer()).toString("base64");
const base = { locale: "en", name: "Aisha", contact: "+60123456789", postcode: "47400", service: "Lawn mowing", size: "", frequency: "", message: "Front yard" };

test("saveQuote writes a new, unforwarded row and one media file per photo", async () => {
  const db = fresh();
  const url = await jpegUrl();
  const id = await saveQuote(db, { ...base, photos: [{ name: "a.jpg", dataUrl: url }, { name: "b.jpg", dataUrl: url }] });
  const q = getQuote(db, id)!;
  assert.equal(q.status, "new");
  assert.equal(q.forwarded, 0);
  assert.equal(q.name, "Aisha");
  assert.equal(q.photoFiles.length, 2);
  for (const f of q.photoFiles) assert.ok(existsSync(join(uploadsDir(), f)));
});

test("saveQuote stores nothing when a photo is not a real image", async () => {
  const db = fresh();
  const bad = "data:image/jpeg;base64," + Buffer.from("<html>not an image</html>").toString("base64");
  await assert.rejects(saveQuote(db, { ...base, photos: [{ name: "x.jpg", dataUrl: await jpegUrl() }, { name: "y.jpg", dataUrl: bad }] }));
  assert.equal(listQuotes(db).length, 0);
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM media").get() as { n: number }).n, 0);
});

test("markQuoteForwarded sets forwarded to 1", async () => {
  const db = fresh();
  const id = await saveQuote(db, { ...base, photos: [{ name: "a.jpg", dataUrl: await jpegUrl() }] });
  markQuoteForwarded(db, id);
  assert.equal(getQuote(db, id)!.forwarded, 1);
});

test("setQuoteStatus accepts the four statuses and rejects anything else", async () => {
  const db = fresh();
  const id = await saveQuote(db, { ...base, photos: [{ name: "a.jpg", dataUrl: await jpegUrl() }] });
  for (const s of ["quoted", "won", "lost", "new"] as const) {
    setQuoteStatus(db, id, s);
    assert.equal(getQuote(db, id)!.status, s);
  }
  assert.throws(() => setQuoteStatus(db, id, "archived" as never));
  assert.equal(getQuote(db, id)!.status, "new");
});

test("listQuotes filters by status and lists newest first", async () => {
  const db = fresh();
  const p = [{ name: "a.jpg", dataUrl: await jpegUrl() }];
  const a = await saveQuote(db, { ...base, name: "First", photos: p });
  const b = await saveQuote(db, { ...base, name: "Second", photos: p });
  setQuoteStatus(db, a, "won");
  assert.deepEqual(listQuotes(db, "new").map((q) => q.id), [b]);
  assert.deepEqual(listQuotes(db, "won").map((q) => q.id), [a]);
  assert.deepEqual(listQuotes(db).map((q) => q.id), [b, a]);
});

test("deleteQuote removes the row and its photo files", async () => {
  const db = fresh();
  const id = await saveQuote(db, { ...base, photos: [{ name: "a.jpg", dataUrl: await jpegUrl() }] });
  const files = getQuote(db, id)!.photoFiles;
  deleteQuote(db, id);
  assert.equal(getQuote(db, id), null);
  for (const f of files) assert.equal(existsSync(join(uploadsDir(), f)), false);
});

test("a quote photo cannot be deleted from the media library while its quote exists", async () => {
  const db = fresh();
  const id = await saveQuote(db, { ...base, photos: [{ name: "a.jpg", dataUrl: await jpegUrl() }] });
  const mediaId = (db.prepare("SELECT id FROM media").get() as { id: string }).id;
  assert.deepEqual(deleteMedia(db, mediaId), { ok: false, reason: "in_use" });
  deleteQuote(db, id);
});

test("countQuotesSince counts only quotes saved after the given time", async () => {
  const db = fresh();
  const p = [{ name: "a.jpg", dataUrl: await jpegUrl() }];
  await saveQuote(db, { ...base, photos: p });
  await saveQuote(db, { ...base, photos: p });
  db.prepare("UPDATE quotes SET created_at = ? WHERE id = 1").run(Date.now() - 2 * 3600_000);
  assert.equal(countQuotesSince(db, Date.now() - 3600_000), 1);
  assert.equal(countQuotesSince(db, 0), 2);
});
