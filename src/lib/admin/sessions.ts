import { createHash, randomBytes } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";

export const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

export type SessionUser = { id: number; email: string; role: string };

const hash = (token: string) => createHash("sha256").update(token).digest("hex");

export function createSession(db: DatabaseSync, userId: number, now = Date.now()): { token: string; expiresAt: number } {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = now + SESSION_MS;
  db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").run(hash(token), userId, expiresAt);
  return { token, expiresAt };
}

export function getSessionUser(db: DatabaseSync, token: string, now = Date.now()): SessionUser | null {
  if (!token) return null;
  const row = db
    .prepare(
      "SELECT s.expires_at AS expiresAt, u.id AS id, u.email AS email, u.role AS role FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?",
    )
    .get(hash(token)) as (SessionUser & { expiresAt: number }) | undefined;
  if (!row) return null;
  if (row.expiresAt < now) {
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token));
    return null;
  }
  return { id: row.id, email: row.email, role: row.role };
}

export function deleteSession(db: DatabaseSync, token: string): void {
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hash(token));
}
