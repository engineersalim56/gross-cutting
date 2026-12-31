import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBasicAuth } from "./basic-auth.ts";

const header = (s: string) => "Basic " + Buffer.from(s, "utf8").toString("base64");

test("reads email and password, email lowercased", () => {
  assert.deepEqual(parseBasicAuth(header("Owner@Example.com:pa:ss word")), { email: "owner@example.com", password: "pa:ss word" });
});

test("rejects missing, malformed and empty values", () => {
  assert.equal(parseBasicAuth(null), null);
  assert.equal(parseBasicAuth("Bearer abc"), null);
  assert.equal(parseBasicAuth(header("no-colon")), null);
  assert.equal(parseBasicAuth(header(":password")), null);
  assert.equal(parseBasicAuth(header("a@b.co:")), null);
});
