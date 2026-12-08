import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openDb } from "./db.ts";
import { ensureOwner, authenticate } from "./owner.ts";

const db = () => openDb(mkdtempSync(join(tmpdir(), "gcc-o-")));
const env = (password: string) => ({ ADMIN_EMAIL: "Owner@Example.com", ADMIN_PASSWORD: password });

test("ensureOwner creates the owner, then reports unchanged", () => {
  const d = db();
  assert.equal(ensureOwner(d, env("a-long-password-1")), "created");
  assert.equal(ensureOwner(d, env("a-long-password-1")), "unchanged");
});
test("email is stored lowercased and login is case-insensitive", () => {
  const d = db();
  ensureOwner(d, env("a-long-password-1"));
  assert.equal(authenticate(d, "OWNER@example.com", "a-long-password-1")?.email, "owner@example.com");
});
test("changing the env password updates the owner; the old password stops working", () => {
  const d = db();
  ensureOwner(d, env("a-long-password-1"));
  assert.equal(ensureOwner(d, env("another-long-password-2")), "updated");
  assert.equal(authenticate(d, "owner@example.com", "a-long-password-1"), null);
  assert.ok(authenticate(d, "owner@example.com", "another-long-password-2"));
});
test("a password shorter than 12 characters is skipped", () => {
  const d = db();
  assert.equal(ensureOwner(d, env("short-pw-8")), "skipped");
  assert.equal((d.prepare("SELECT COUNT(*) AS n FROM users").get() as { n: number }).n, 0);
});
test("missing env is skipped", () => {
  assert.equal(ensureOwner(db(), {}), "skipped");
});
test("unknown email and wrong password both return null", () => {
  const d = db();
  ensureOwner(d, env("a-long-password-1"));
  assert.equal(authenticate(d, "nobody@example.com", "a-long-password-1"), null);
  assert.equal(authenticate(d, "owner@example.com", "wrong-password-here"), null);
});
test("changing the password ends the owner's existing sessions", async () => {
  const { createSession, getSessionUser } = await import("./sessions.ts");
  const d = db();
  ensureOwner(d, env("a-long-password-1"));
  const id = (d.prepare("SELECT id FROM users").get() as { id: number }).id;
  const { token } = createSession(d, id);
  ensureOwner(d, env("another-long-password-2"));
  assert.equal(getSessionUser(d, token), null);
});
