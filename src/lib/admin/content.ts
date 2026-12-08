import type { DatabaseSync } from "node:sqlite";
import { kindLabels, projects as seedProjects, type Project } from "../../config/projects.ts";
import { jobs as seedJobs, type Job } from "../../config/jobs.ts";

export class ContentError extends Error {
  fields: Record<string, string>;
  constructor(fields: Record<string, string>) {
    super("invalid");
    this.fields = fields;
  }
}

export type ProjectInput = {
  mediaId: string;
  kind: Project["kind"];
  titleEn: string;
  titleMs: string;
  bodyEn: string;
  bodyMs: string;
  area?: string;
};
export type ProjectRecord = ProjectInput & { id: number; createdAt: number };

export type JobInput = {
  beforeId: string;
  afterId: string;
  titleEn: string;
  titleMs: string;
  bodyEn: string;
  bodyMs: string;
  area?: string;
};
export type JobRecord = JobInput & { id: number; createdAt: number };

const KINDS = Object.keys(kindLabels.en);
const TITLE_MAX = 120;
const BODY_MAX = 400;
const AREA_MAX = 60;

function text(errors: Record<string, string>, key: string, value: string, max: number): string {
  const v = (value ?? "").trim();
  if (v.length === 0) errors[key] = "required";
  else if (v.length > max) errors[key] = "too_long";
  return v;
}

function mediaKind(db: DatabaseSync, id: string): string | null {
  const row = db.prepare("SELECT kind FROM media WHERE id = ?").get(id) as { kind: string } | undefined;
  return row?.kind ?? null;
}

function validateProject(db: DatabaseSync, input: ProjectInput): ProjectInput {
  const errors: Record<string, string> = {};
  const out: ProjectInput = {
    mediaId: input.mediaId,
    kind: input.kind,
    titleEn: text(errors, "titleEn", input.titleEn, TITLE_MAX),
    titleMs: text(errors, "titleMs", input.titleMs, TITLE_MAX),
    bodyEn: text(errors, "bodyEn", input.bodyEn, BODY_MAX),
    bodyMs: text(errors, "bodyMs", input.bodyMs, BODY_MAX),
    area: (input.area ?? "").trim().slice(0, AREA_MAX) || undefined,
  };
  if (!KINDS.includes(input.kind)) errors.kind = "invalid";
  if (mediaKind(db, input.mediaId) === null) errors.mediaId = "invalid";
  if (Object.keys(errors).length > 0) throw new ContentError(errors);
  return out;
}

function validateJob(db: DatabaseSync, input: JobInput): JobInput {
  const errors: Record<string, string> = {};
  const out: JobInput = {
    beforeId: input.beforeId,
    afterId: input.afterId,
    titleEn: text(errors, "titleEn", input.titleEn, TITLE_MAX),
    titleMs: text(errors, "titleMs", input.titleMs, TITLE_MAX),
    bodyEn: text(errors, "bodyEn", input.bodyEn, BODY_MAX),
    bodyMs: text(errors, "bodyMs", input.bodyMs, BODY_MAX),
    area: (input.area ?? "").trim().slice(0, AREA_MAX) || undefined,
  };
  if (mediaKind(db, input.beforeId) !== "image") errors.beforeId = "invalid";
  if (mediaKind(db, input.afterId) !== "image") errors.afterId = "invalid";
  if (Object.keys(errors).length > 0) throw new ContentError(errors);
  return out;
}

const PROJECT_COLUMNS =
  "id, media_id AS mediaId, kind, title_en AS titleEn, title_ms AS titleMs, body_en AS bodyEn, body_ms AS bodyMs, area, created_at AS createdAt";

function projectRecord(row: Record<string, unknown>): ProjectRecord {
  return { ...row, area: (row.area as string | null) ?? undefined } as ProjectRecord;
}

export function listProjects(db: DatabaseSync): ProjectRecord[] {
  return db.prepare(`SELECT ${PROJECT_COLUMNS} FROM projects ORDER BY created_at DESC, id DESC`).all().map(projectRecord);
}

export function getProject(db: DatabaseSync, id: number): ProjectRecord | null {
  const row = db.prepare(`SELECT ${PROJECT_COLUMNS} FROM projects WHERE id = ?`).get(id);
  return row ? projectRecord(row) : null;
}

export function createProject(db: DatabaseSync, input: ProjectInput): number {
  const v = validateProject(db, input);
  const r = db
    .prepare("INSERT INTO projects (media_id, kind, title_en, title_ms, body_en, body_ms, area, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(v.mediaId, v.kind, v.titleEn, v.titleMs, v.bodyEn, v.bodyMs, v.area ?? null, Date.now());
  return Number(r.lastInsertRowid);
}

export function updateProject(db: DatabaseSync, id: number, input: ProjectInput): void {
  const v = validateProject(db, input);
  db.prepare("UPDATE projects SET media_id = ?, kind = ?, title_en = ?, title_ms = ?, body_en = ?, body_ms = ?, area = ? WHERE id = ?").run(
    v.mediaId, v.kind, v.titleEn, v.titleMs, v.bodyEn, v.bodyMs, v.area ?? null, id,
  );
}

export function deleteProject(db: DatabaseSync, id: number): void {
  db.prepare("DELETE FROM projects WHERE id = ?").run(id);
}

const JOB_COLUMNS =
  "id, before_id AS beforeId, after_id AS afterId, title_en AS titleEn, title_ms AS titleMs, body_en AS bodyEn, body_ms AS bodyMs, area, created_at AS createdAt";

function jobRecord(row: Record<string, unknown>): JobRecord {
  return { ...row, area: (row.area as string | null) ?? undefined } as JobRecord;
}

export function listJobs(db: DatabaseSync): JobRecord[] {
  return db.prepare(`SELECT ${JOB_COLUMNS} FROM jobs ORDER BY created_at DESC, id DESC`).all().map(jobRecord);
}

export function getJob(db: DatabaseSync, id: number): JobRecord | null {
  const row = db.prepare(`SELECT ${JOB_COLUMNS} FROM jobs WHERE id = ?`).get(id);
  return row ? jobRecord(row) : null;
}

export function createJob(db: DatabaseSync, input: JobInput): number {
  const v = validateJob(db, input);
  const r = db
    .prepare("INSERT INTO jobs (before_id, after_id, title_en, title_ms, body_en, body_ms, area, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(v.beforeId, v.afterId, v.titleEn, v.titleMs, v.bodyEn, v.bodyMs, v.area ?? null, Date.now());
  return Number(r.lastInsertRowid);
}

export function updateJob(db: DatabaseSync, id: number, input: JobInput): void {
  const v = validateJob(db, input);
  db.prepare("UPDATE jobs SET before_id = ?, after_id = ?, title_en = ?, title_ms = ?, body_en = ?, body_ms = ?, area = ? WHERE id = ?").run(
    v.beforeId, v.afterId, v.titleEn, v.titleMs, v.bodyEn, v.bodyMs, v.area ?? null, id,
  );
}

export function deleteJob(db: DatabaseSync, id: number): void {
  db.prepare("DELETE FROM jobs WHERE id = ?").run(id);
}

/** Everything the public Projects gallery shows: admin-added items (newest first), then the hard-coded ones. */
export function allProjects(db: DatabaseSync): Project[] {
  const rows = db
    .prepare(
      `SELECT p.id, p.kind, p.title_en, p.title_ms, p.body_en, p.body_ms, p.area,
              m.kind AS mediaKind, m.file AS file, po.file AS posterFile
       FROM projects p JOIN media m ON m.id = p.media_id LEFT JOIN media po ON po.id = m.poster_id
       ORDER BY p.created_at DESC, p.id DESC`,
    )
    .all() as Record<string, string | number | null>[];
  const added: Project[] = rows.map((r) => {
    const poster = r.posterFile ? `/uploads/${r.posterFile}` : undefined;
    const base = {
      id: `db-${r.id}`,
      kind: r.kind as Project["kind"],
      title: { en: String(r.title_en), ms: String(r.title_ms) },
      body: { en: String(r.body_en), ms: String(r.body_ms) },
      ...(r.area ? { area: String(r.area) } : {}),
    };
    if (r.mediaKind === "video") {
      return { ...base, image: poster ?? "", video: { src: `/uploads/${r.file}`, ...(poster ? { poster } : {}) } };
    }
    return { ...base, image: `/uploads/${r.file}` };
  });
  return [...added, ...seedProjects];
}

/** Everything the public before-and-after section shows: admin-added jobs (newest first), then the hard-coded ones. */
export function allJobs(db: DatabaseSync): Job[] {
  const rows = db
    .prepare(
      `SELECT j.id, j.title_en, j.title_ms, j.body_en, j.body_ms, j.area,
              b.file AS bFile, b.width AS bW, b.height AS bH, b.alt_en AS bAltEn, b.alt_ms AS bAltMs,
              a.file AS aFile, a.width AS aW, a.height AS aH, a.alt_en AS aAltEn, a.alt_ms AS aAltMs
       FROM jobs j JOIN media b ON b.id = j.before_id JOIN media a ON a.id = j.after_id
       ORDER BY j.created_at DESC, j.id DESC`,
    )
    .all() as Record<string, string | number | null>[];
  const added: Job[] = rows.map((r) => {
    const te = String(r.title_en);
    const tm = String(r.title_ms);
    return {
      id: `db-${r.id}`,
      title: { en: te, ms: tm },
      body: { en: String(r.body_en), ms: String(r.body_ms) },
      before: {
        src: `/uploads/${r.bFile}`,
        alt: { en: String(r.bAltEn || `${te} (before)`), ms: String(r.bAltMs || `${tm} (sebelum)`) },
        width: Number(r.bW), height: Number(r.bH),
      },
      after: {
        src: `/uploads/${r.aFile}`,
        alt: { en: String(r.aAltEn || `${te} (after)`), ms: String(r.aAltMs || `${tm} (selepas)`) },
        width: Number(r.aW), height: Number(r.aH),
      },
      ...(r.area ? { area: String(r.area) } : {}),
    };
  });
  return [...added, ...seedJobs];
}
