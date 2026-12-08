import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openDb } from "./db.ts";

const tmp = () => mkdtempSync(join(tmpdir(), "gcc-db-"));
const tables = (db: ReturnType<typeof openDb>) =>
  (db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all() as { name: string }[])
    .map((r) => r.name)
    .sort();

test("openDb creates all tables", () => {
  const db = openDb(tmp());
  assert.deepEqual(tables(db), ["jobs", "login_failures", "media", "projects", "quotes", "sessions", "users"]);
});

test("opening the same directory twice does not rerun migrations", () => {
  const dir = tmp();
  openDb(dir).close();
  const db = openDb(dir);
  assert.equal((db.prepare("PRAGMA user_version").get() as { user_version: number }).user_version, 1);
});

test("a project cannot reference a missing media row", () => {
  const db = openDb(tmp());
  assert.throws(() =>
    db
      .prepare(
        "INSERT INTO projects (media_id, kind, title_en, title_ms, body_en, body_ms, created_at) VALUES ('nope','hedge','a','b','c','d',1)",
      )
      .run(),
  );
});

test("deleting media that a project references fails", () => {
  const db = openDb(tmp());
  db.prepare("INSERT INTO media (id, kind, file, bytes, created_at) VALUES ('m1','image','m1.webp',1,1)").run();
  db.prepare(
    "INSERT INTO projects (media_id, kind, title_en, title_ms, body_en, body_ms, created_at) VALUES ('m1','hedge','a','b','c','d',1)",
  ).run();
  assert.throws(() => db.prepare("DELETE FROM media WHERE id='m1'").run());
});
