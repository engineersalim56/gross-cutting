import type { DatabaseSync } from "node:sqlite";
import { hashPassword, verifyPassword } from "./password.ts";

export const MIN_PASSWORD_LENGTH = 12;

// Verified against when the email is unknown, so timing does not reveal which emails exist.
const DUMMY_HASH = hashPassword("not-a-real-password");

type Row = { id: number; email: string; password_hash: string };

/** Create or sync the owner account from ADMIN_EMAIL / ADMIN_PASSWORD. */
export function ensureOwner(
  db: DatabaseSync,
  env: { ADMIN_EMAIL?: string; ADMIN_PASSWORD?: string },
): "created" | "updated" | "unchanged" | "skipped" {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD;
  if (!email || !password || password.length < MIN_PASSWORD_LENGTH) return "skipped";

  const owner = db.prepare("SELECT id, email, password_hash FROM users WHERE role = 'owner' ORDER BY id LIMIT 1").get() as Row | undefined;
  if (!owner) {
    db.prepare("INSERT INTO users (email, password_hash, role, created_at) VALUES (?, ?, 'owner', ?)").run(email, hashPassword(password), Date.now());
    return "created";
  }
  if (owner.email === email && verifyPassword(password, owner.password_hash)) return "unchanged";
  db.prepare("UPDATE users SET email = ?, password_hash = ? WHERE id = ?").run(email, hashPassword(password), owner.id);
  // A changed password must end every existing session.
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(owner.id);
  return "updated";
}

export function authenticate(db: DatabaseSync, email: string, password: string): { id: number; email: string } | null {
  const user = db.prepare("SELECT id, email, password_hash FROM users WHERE email = ?").get(email.trim().toLowerCase()) as Row | undefined;
  const ok = verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  return user && ok ? { id: user.id, email: user.email } : null;
}
