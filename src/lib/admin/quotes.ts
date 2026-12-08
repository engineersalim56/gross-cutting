import type { DatabaseSync } from "node:sqlite";
import { deleteMedia, storeMedia } from "./media.ts";

export const QUOTE_STATUSES = ["new", "quoted", "won", "lost"] as const;
export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

export type QuoteInput = {
  locale: string;
  name: string;
  contact: string;
  postcode: string;
  service: string;
  size: string;
  frequency: string;
  message: string;
  photos: { name: string; dataUrl: string }[];
};

export type QuoteRow = {
  id: number;
  createdAt: number;
  locale: string;
  name: string;
  contact: string;
  postcode: string;
  service: string;
  size: string;
  frequency: string;
  message: string;
  status: QuoteStatus;
  forwarded: number;
  photos: string[];
};

type Raw = {
  id: number; created_at: number; locale: string; name: string; contact: string; postcode: string;
  service: string; size: string; frequency: string; message: string; status: QuoteStatus; forwarded: number; photos: string;
};

function parseIds(json: string): string[] {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function toRow(r: Raw): QuoteRow {
  return {
    id: r.id, createdAt: r.created_at, locale: r.locale, name: r.name, contact: r.contact, postcode: r.postcode,
    service: r.service, size: r.size, frequency: r.frequency, message: r.message, status: r.status,
    forwarded: r.forwarded, photos: parseIds(r.photos),
  };
}

/** Save a quote request and its photos. Nothing is kept if any photo is not a real image. */
export async function saveQuote(db: DatabaseSync, input: QuoteInput): Promise<number> {
  const stored: string[] = [];
  try {
    for (const photo of input.photos) {
      const m = /^data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(photo.dataUrl);
      if (!m) throw new Error("bad photo");
      const { id } = await storeMedia(db, { bytes: Buffer.from(m[1], "base64"), altEn: `Customer photo from ${input.name}`.slice(0, 200) });
      stored.push(id);
    }
    const res = db
      .prepare(
        "INSERT INTO quotes (created_at, locale, name, contact, postcode, service, size, frequency, message, photos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      )
      .run(Date.now(), input.locale, input.name, input.contact, input.postcode, input.service, input.size, input.frequency, input.message, JSON.stringify(stored));
    return Number(res.lastInsertRowid);
  } catch (error) {
    for (const id of stored) deleteMedia(db, id);
    throw error;
  }
}

export function markQuoteForwarded(db: DatabaseSync, id: number): void {
  db.prepare("UPDATE quotes SET forwarded = 1 WHERE id = ?").run(id);
}

export function listQuotes(db: DatabaseSync, status?: QuoteStatus): QuoteRow[] {
  const rows = (status
    ? db.prepare("SELECT * FROM quotes WHERE status = ? ORDER BY id DESC").all(status)
    : db.prepare("SELECT * FROM quotes ORDER BY id DESC").all()) as Raw[];
  return rows.map(toRow);
}

export function countQuotes(db: DatabaseSync): Record<QuoteStatus, number> {
  const out: Record<QuoteStatus, number> = { new: 0, quoted: 0, won: 0, lost: 0 };
  for (const r of db.prepare("SELECT status, COUNT(*) AS n FROM quotes GROUP BY status").all() as { status: QuoteStatus; n: number }[]) out[r.status] = r.n;
  return out;
}

export function getQuote(db: DatabaseSync, id: number): (QuoteRow & { photoFiles: string[] }) | null {
  const r = db.prepare("SELECT * FROM quotes WHERE id = ?").get(id) as Raw | undefined;
  if (!r) return null;
  const row = toRow(r);
  const files = row.photos.map((m) => (db.prepare("SELECT file FROM media WHERE id = ?").get(m) as { file: string } | undefined)?.file).filter((f): f is string => !!f);
  return { ...row, photoFiles: files };
}

export function setQuoteStatus(db: DatabaseSync, id: number, status: QuoteStatus): void {
  if (!QUOTE_STATUSES.includes(status)) throw new Error("invalid status");
  db.prepare("UPDATE quotes SET status = ? WHERE id = ?").run(status, id);
}

/** Delete the row first (the media library refuses to delete files a quote uses), then its photos. */
export function deleteQuote(db: DatabaseSync, id: number): void {
  const r = db.prepare("SELECT photos FROM quotes WHERE id = ?").get(id) as { photos: string } | undefined;
  if (!r) return;
  db.prepare("DELETE FROM quotes WHERE id = ?").run(id);
  for (const m of parseIds(r.photos)) deleteMedia(db, m);
}

/** How many quotes were saved since `sinceMs` (used as a site-wide cap so spoofed IPs cannot fill the disk). */
export function countQuotesSince(db: DatabaseSync, sinceMs: number): number {
  return (db.prepare("SELECT COUNT(*) AS n FROM quotes WHERE created_at >= ?").get(sinceMs) as { n: number }).n;
}
