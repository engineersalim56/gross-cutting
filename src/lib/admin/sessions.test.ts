import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openDb } from "./db.ts";
import { createSession, getSessionUser, deleteSession } from "./sessions.ts";

function setup() {
  const db = openDb(mkdtempSync(join(tmpdir(), "gcc-s-")));
  db.prepare("INSERT INTO users (id, email, password_hash, created_at) VALUES (1,'a@b.co','x',1)").run();
  return db;
}

test("a session token resolves to its user", () => {
  const db = setup();
  const { token } = createSession(db, 1);
  assert.deepEqual(getSessionUser(db, token), { id: 1, email: "a@b.co", role: "owner" });
});
test("an expired session returns null and is removed", () => {
  const db = setup();
  const { token, expiresAt } = createSession(db, 1, 1_000);
  assert.equal(getSessionUser(db, token, expiresAt + 1), null);
  assert.equal((db.prepare("SELECT COUNT(*) AS n FROM sessions").get() as { n: number }).n, 0);
});
test("the token is not stored in plaintext", () => {
  const db = setup();
  const { token } = createSession(db, 1);
  const row = db.prepare("SELECT token_hash FROM sessions").get() as { token_hash: string };
  assert.notEqual(row.token_hash, token);
});
test("a deleted session no longer resolves", () => {
  const db = setup();
  const { token } = createSession(db, 1);
  deleteSession(db, token);
  assert.equal(getSessionUser(db, token), null);
});
test("an unknown token returns null", () => {
  assert.equal(getSessionUser(setup(), "nope"), null);
});
