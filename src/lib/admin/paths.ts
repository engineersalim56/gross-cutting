import { join } from "node:path";

/** Where the SQLite file and uploads live. `/data` in Docker, `.data` locally. */
export function dataDir(): string {
  return process.env.DATA_DIR || join(process.cwd(), ".data");
}

export function uploadsDir(): string {
  return join(dataDir(), "uploads");
}
