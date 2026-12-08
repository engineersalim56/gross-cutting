import { randomBytes } from "node:crypto";
import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import sharp from "sharp";
import { uploadsDir } from "./paths.ts";

export const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
export const MAX_IMAGE_SIDE = 2000;

export function maxVideoBytes(): number {
  const mb = Number(process.env.MAX_VIDEO_MB);
  return (Number.isFinite(mb) && mb > 0 ? mb : 50) * 1024 * 1024;
}

export type UploadErrorCode = "type" | "too_large" | "empty";

export class UploadError extends Error {
  code: UploadErrorCode;
  constructor(code: UploadErrorCode) {
    super(code);
    this.code = code;
  }
}

export type MediaKind = "jpeg" | "png" | "webp" | "mp4" | "webm";

/** Identify a file by its first bytes. The file name and the declared type are never trusted. */
export function sniffMedia(buf: Buffer): MediaKind | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpeg";
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buf.length >= 12 && buf.toString("latin1", 0, 4) === "RIFF" && buf.toString("latin1", 8, 12) === "WEBP") return "webp";
  if (buf.length >= 12 && buf.toString("latin1", 4, 8) === "ftyp") return "mp4";
  if (buf.length >= 4 && buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) return "webm";
  return null;
}

/** Fix rotation, shrink to 2000px, re-encode as WebP and drop all metadata (EXIF, GPS). */
export async function processImage(buf: Buffer): Promise<{ buf: Buffer; width: number; height: number }> {
  const { data, info } = await sharp(buf, { failOn: "error" })
    .rotate()
    .resize({ width: MAX_IMAGE_SIDE, height: MAX_IMAGE_SIDE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer({ resolveWithObject: true });
  return { buf: data, width: info.width, height: info.height };
}

export async function storeMedia(
  db: DatabaseSync,
  input: { bytes: Buffer; altEn?: string; altMs?: string; maxVideoBytes?: number },
): Promise<{ id: string; kind: "image" | "video"; file: string }> {
  const { bytes } = input;
  if (bytes.length === 0) throw new UploadError("empty");
  const detected = sniffMedia(bytes);
  if (!detected) throw new UploadError("type");

  const id = randomBytes(8).toString("hex");
  let kind: "image" | "video";
  let file: string;
  let out: Buffer;
  let width: number | null = null;
  let height: number | null = null;

  if (detected === "mp4" || detected === "webm") {
    if (bytes.length > (input.maxVideoBytes ?? maxVideoBytes())) throw new UploadError("too_large");
    kind = "video";
    file = `${id}.${detected}`;
    out = bytes;
  } else {
    if (bytes.length > MAX_IMAGE_BYTES) throw new UploadError("too_large");
    let processed;
    try {
      processed = await processImage(bytes);
    } catch {
      throw new UploadError("type");
    }
    kind = "image";
    file = `${id}.webp`;
    out = processed.buf;
    width = processed.width;
    height = processed.height;
  }

  const path = join(uploadsDir(), file);
  writeFileSync(path, out);
  try {
    db.prepare(
      "INSERT INTO media (id, kind, file, width, height, bytes, alt_en, alt_ms, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ).run(id, kind, file, width, height, out.length, (input.altEn ?? "").slice(0, 200), (input.altMs ?? "").slice(0, 200), Date.now());
  } catch (error) {
    unlinkSync(path);
    throw error;
  }
  return { id, kind, file };
}

export function deleteMedia(db: DatabaseSync, id: string): { ok: true } | { ok: false; reason: "in_use" } {
  const used =
    db.prepare("SELECT 1 FROM projects WHERE media_id = ? UNION ALL SELECT 1 FROM jobs WHERE before_id = ? OR after_id = ? UNION ALL SELECT 1 FROM media WHERE poster_id = ? UNION ALL SELECT 1 FROM quotes WHERE photos LIKE ? LIMIT 1").get(
      id, id, id, id, `%"${id}"%`,
    ) !== undefined;
  if (used) return { ok: false, reason: "in_use" };
  const row = db.prepare("SELECT file FROM media WHERE id = ?").get(id) as { file: string } | undefined;
  if (!row) return { ok: true };
  db.prepare("DELETE FROM media WHERE id = ?").run(id);
  const path = join(uploadsDir(), row.file);
  if (existsSync(path)) unlinkSync(path);
  return { ok: true };
}

const FILE_NAME = /^[a-f0-9]{16}\.(webp|mp4|webm)$/;

/** Map URL segments to a file inside the uploads folder, or null. Only generated names are served. */
export function resolveUploadPath(segments: string[]): string | null {
  if (segments.length !== 1 || !FILE_NAME.test(segments[0])) return null;
  return join(uploadsDir(), segments[0]);
}

export function mimeFor(file: string): string {
  if (file.endsWith(".webp")) return "image/webp";
  if (file.endsWith(".mp4")) return "video/mp4";
  if (file.endsWith(".webm")) return "video/webm";
  return "application/octet-stream";
}

export type MediaRow = {
  id: string;
  kind: "image" | "video";
  file: string;
  width: number | null;
  height: number | null;
  bytes: number;
  altEn: string;
  altMs: string;
  posterId: string | null;
  createdAt: number;
};

export function listMedia(db: DatabaseSync): MediaRow[] {
  return db
    .prepare(
      "SELECT id, kind, file, width, height, bytes, alt_en AS altEn, alt_ms AS altMs, poster_id AS posterId, created_at AS createdAt FROM media ORDER BY created_at DESC, rowid DESC",
    )
    .all()
    .map((r) => ({ ...r })) as MediaRow[];
}

export function updateMediaAlt(db: DatabaseSync, id: string, altEn: string, altMs: string): void {
  db.prepare("UPDATE media SET alt_en = ?, alt_ms = ? WHERE id = ?").run(altEn.trim().slice(0, 200), altMs.trim().slice(0, 200), id);
}

/** Give a video a poster image (or clear it with null). False when the ids do not fit. */
export function setPoster(db: DatabaseSync, videoId: string, posterId: string | null): boolean {
  const video = db.prepare("SELECT kind FROM media WHERE id = ?").get(videoId) as { kind: string } | undefined;
  if (!video || video.kind !== "video") return false;
  if (posterId !== null) {
    const poster = db.prepare("SELECT kind FROM media WHERE id = ?").get(posterId) as { kind: string } | undefined;
    if (!poster || poster.kind !== "image") return false;
  }
  db.prepare("UPDATE media SET poster_id = ? WHERE id = ?").run(posterId, videoId);
  return true;
}
