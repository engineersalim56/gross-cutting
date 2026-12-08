import { test } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword } from "./password.ts";

test("a password verifies against its own hash", () => {
  assert.equal(verifyPassword("correct horse battery", hashPassword("correct horse battery")), true);
});
test("a wrong password is rejected", () => {
  assert.equal(verifyPassword("wrong password!!", hashPassword("correct horse battery")), false);
});
test("a malformed stored hash is rejected, not thrown", () => {
  assert.equal(verifyPassword("x", "garbage"), false);
  assert.equal(verifyPassword("x", ""), false);
});
test("two hashes of one password differ (random salt)", () => {
  assert.notEqual(hashPassword("same password 123"), hashPassword("same password 123"));
});
