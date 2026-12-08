import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openDb } from "./db.ts";
import { loginAllowed, recordLoginFailure, clearLoginFailures } from "./login-limit.ts";

const db = () => openDb(mkdtempSync(join(tmpdir(), "gcc-l-")));
const MIN = 60_000;

test("five failures block that key, other keys stay open", () => {
  const d = db();
  for (let i = 0; i < 5; i++) recordLoginFailure(d, ["ip:1"], 1_000 + i);
  assert.equal(loginAllowed(d, ["ip:1"], 2_000), false);
  assert.equal(loginAllowed(d, ["ip:2"], 2_000), true);
});
test("four failures still allow a login", () => {
  const d = db();
  for (let i = 0; i < 4; i++) recordLoginFailure(d, ["ip:1"], 1_000 + i);
  assert.equal(loginAllowed(d, ["ip:1"], 2_000), true);
});
test("the block lifts after 15 minutes", () => {
  const d = db();
  for (let i = 0; i < 5; i++) recordLoginFailure(d, ["ip:1"], 1_000);
  assert.equal(loginAllowed(d, ["ip:1"], 1_000 + 16 * MIN), true);
});
test("blocking either key (ip or email) blocks the attempt", () => {
  const d = db();
  for (let i = 0; i < 5; i++) recordLoginFailure(d, ["email:a@b.co"], 1_000);
  assert.equal(loginAllowed(d, ["ip:9", "email:a@b.co"], 2_000), false);
});
test("clearing failures reopens the key", () => {
  const d = db();
  for (let i = 0; i < 5; i++) recordLoginFailure(d, ["ip:1"], 1_000);
  clearLoginFailures(d, ["ip:1"]);
  assert.equal(loginAllowed(d, ["ip:1"], 2_000), true);
});
