import type { DatabaseSync } from "node:sqlite";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;

/** False when any of the keys (for example `ip:1.2.3.4`, `email:a@b.co`) already has 5 recent failures. */
export function loginAllowed(db: DatabaseSync, keys: string[], now = Date.now()): boolean {
  const count = db.prepare("SELECT COUNT(*) AS n FROM login_failures WHERE key = ? AND at > ?");
  return keys.every((key) => (count.get(key, now - WINDOW_MS) as { n: number }).n < MAX_FAILURES);
}

export function recordLoginFailure(db: DatabaseSync, keys: string[], now = Date.now()): void {
  db.prepare("DELETE FROM login_failures WHERE at <= ?").run(now - WINDOW_MS);
  const insert = db.prepare("INSERT INTO login_failures (key, at) VALUES (?, ?)");
  for (const key of keys) insert.run(key, now);
}

export function clearLoginFailures(db: DatabaseSync, keys: string[]): void {
  const del = db.prepare("DELETE FROM login_failures WHERE key = ?");
  for (const key of keys) del.run(key);
}
