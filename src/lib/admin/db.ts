import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { dataDir } from "./paths.ts";

const MIGRATION_1 = `
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'owner',
  created_at INTEGER NOT NULL
);
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE TABLE login_failures (key TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX login_failures_key ON login_failures(key, at);
CREATE TABLE media (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK (kind IN ('image','video')),
  file TEXT NOT NULL,
  width INTEGER,
  height INTEGER,
  bytes INTEGER NOT NULL,
  alt_en TEXT NOT NULL DEFAULT '',
  alt_ms TEXT NOT NULL DEFAULT '',
  poster_id TEXT REFERENCES media(id),
  created_at INTEGER NOT NULL
);
CREATE TABLE projects (
  id INTEGER PRIMARY KEY,
  media_id TEXT NOT NULL REFERENCES media(id),
  kind TEXT NOT NULL,
  title_en TEXT NOT NULL, title_ms TEXT NOT NULL,
  body_en TEXT NOT NULL, body_ms TEXT NOT NULL,
  area TEXT,
  created_at INTEGER NOT NULL
);
CREATE TABLE jobs (
  id INTEGER PRIMARY KEY,
  before_id TEXT NOT NULL REFERENCES media(id),
  after_id TEXT NOT NULL REFERENCES media(id),
  title_en TEXT NOT NULL, title_ms TEXT NOT NULL,
  body_en TEXT NOT NULL, body_ms TEXT NOT NULL,
  area TEXT,
  created_at INTEGER NOT NULL
);
CREATE TABLE quotes (
  id INTEGER PRIMARY KEY,
  created_at INTEGER NOT NULL,
  locale TEXT NOT NULL DEFAULT 'en',
  name TEXT NOT NULL, contact TEXT NOT NULL,
  postcode TEXT NOT NULL DEFAULT '', service TEXT NOT NULL,
  size TEXT NOT NULL DEFAULT '', frequency TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','quoted','won','lost')),
  forwarded INTEGER NOT NULL DEFAULT 0,
  photos TEXT NOT NULL DEFAULT '[]'
);
`;

/** Open (and migrate) the database in `dir`. Creates `dir` and `dir/uploads`. */
export function openDb(dir: string): DatabaseSync {
  mkdirSync(join(dir, "uploads"), { recursive: true });
  const db = new DatabaseSync(join(dir, "app.db"));
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  const version = (db.prepare("PRAGMA user_version").get() as { user_version: number }).user_version;
  if (version < 1) {
    db.exec("BEGIN");
    try {
      db.exec(MIGRATION_1);
      db.exec("PRAGMA user_version = 1");
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  return db;
}

const globalForDb = globalThis as unknown as { __gccDb?: { dir: string; db: DatabaseSync } };

/** One shared connection per process (survives dev hot reloads). */
export function getDb(): DatabaseSync {
  const dir = dataDir();
  if (!globalForDb.__gccDb || globalForDb.__gccDb.dir !== dir) {
    globalForDb.__gccDb = { dir, db: openDb(dir) };
  }
  return globalForDb.__gccDb.db;
}
