# Admin panel — design

Status: awaiting owner approval. Date: 2026-12-08.

## Intent and why
The owner wants to add photos, videos and content to grasscutandclean.com
himself (initially new Projects gallery items and before/after jobs) without a
developer or a redeploy, and to see quote requests with their photos. Today all
content lives in code (`src/config/jobs.ts`, `projects.ts`, dictionaries) and
`public/`; `/api/quote` only forwards to a webhook and stores nothing.

## Goals
- Password-protected `/admin` (email + password), one owner account, schema ready for staff.
- Media library: upload, delete, reorder photos and videos.
- Projects gallery items and before/after jobs: create, edit, delete, with EN and MS title/caption and alt text.
- Quote inbox: requests saved with photos; status new / quoted / won / lost.
- Public pages show admin-added items alongside the existing hard-coded ones, and update after a save without a redeploy.
- Phase 2 (after phase 1 is live): edit key site text in EN/MS.

## Non-goals
- Public user accounts, comments, payments, a full page builder.
- Replacing the existing code-based content; it stays as the seed.
- Hosted object storage or Postgres (can be added later).

## Anti-goals (a failure even if it works)
- Weak auth, or a password in code, logs, the repo or chat.
- Uploads that disappear on redeploy.
- A slower or less indexable public site; broken SEO/schema/sitemap for gallery items.

## Constraints
- Next.js 16 App Router, `cacheComponents`, `output: standalone`, Node 22 (Alpine image); read `node_modules/next/dist/docs/` before coding.
- Single Coolify container; needs one persistent volume mounted at `/data`.
- No invented facts: admin-added items show only what the owner enters.

## Approaches considered
1. SQLite + uploads on a Coolify volume — **chosen by owner**. No new services, one folder to back up.
2. Coolify Postgres + volume — more robust, extra service; not needed at this scale.
3. R2/S3 + hosted DB — best for large video/CDN; new accounts and cost.

## Decisions (builder's calls unless marked owner)
- Owner: SQLite on Coolify; email + password; images and videos go to Projects like the existing gallery.
- Storage: Node's built-in `node:sqlite` (no native dependency; prints an experimental warning) at `/data/app.db`; files in `/data/uploads`. Fallback to `better-sqlite3` if `node:sqlite` proves unstable in the container.
- Passwords: `scrypt` with per-user salt, constant-time compare. Owner account is created on first start from env `ADMIN_EMAIL` and `ADMIN_PASSWORD`; the owner sets these in Coolify. Never logged or stored in plaintext.
- Sessions: random 32-byte token, only its hash stored in SQLite; `HttpOnly`, `Secure`, `SameSite=Lax` cookie, 7-day expiry, logout deletes it. Login rate limit (per IP and per email) with generic error messages. CSRF: Server Actions' origin check plus SameSite; admin routes `noindex` and disallowed in robots.
- Auth checked inside every admin page, action and route (not only a proxy/middleware).
- Uploads: allow JPEG/PNG/WebP, MP4/WebM; content sniffed by magic bytes, not by extension or declared type; random filenames; images resized with `sharp` (max 2000 px, WebP) with EXIF stripped; photos ≤ 15 MB in, videos ≤ 50 MB (configurable). Served by a `/uploads/[...]` route handler with long cache headers and `nosniff`; path traversal blocked.
- Public rendering: DB-backed parts of the public pages read SQLite per request (`connection()` inside a `<Suspense>` boundary whose fallback shows the existing hard-coded items), so admin saves show up immediately with no cache tags and no stale build-time copy. Videos use `<video controls preload="none" poster>`; poster is optional.
- SEO: gallery items join the sitemap image entries and JSON-LD only with owner-entered fields; no fabricated dates, areas or ratings.
- Quote inbox: `/api/quote` saves the request and photos to SQLite/`/data` first, then still forwards to `QUOTE_WEBHOOK_URL` if set; a webhook failure never loses the lead. Contact data kept only for follow-up; owner can delete a request.
- Backups: documented copy of `/data` (Coolify volume backup/scheduled copy). Owner action.
- Uploads go through a `POST /admin/upload` route handler (no Server Action body-size limit); it checks the session and the `Origin` header.
- Admin UI: simple, mobile-friendly, English only, matches the site's tokens; accessible forms.

## Left to the builder
Table layouts, file/folder structure, admin visual details, migration mechanism, exact upload limits, test approach.

## Owner actions needed
1. In Coolify add a persistent storage volume mounted at `/data`.
2. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (long, unique) in Coolify, then redeploy. Change the password later by editing the variable.

## Rollout
Build locally, test (auth, upload validation, public rendering, quote flow), push, redeploy, verify live. Phase 2 text editing after.

## Risks
A custom admin is a security surface; mitigations above. `node:sqlite` is experimental. Video size and the single-VPS disk are the practical limits.
