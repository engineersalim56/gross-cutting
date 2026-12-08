# Admin Panel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A password-protected `/admin` where the owner uploads photos/videos, manages Projects and before/after jobs (EN + MS), and reads saved quote requests; public pages show the result without a redeploy.

**Architecture:** One Next.js container. Data in SQLite (`node:sqlite`) at `$DATA_DIR/app.db`, files in `$DATA_DIR/uploads`, both on a Coolify volume mounted at `/data`. Pure logic lives in `src/lib/admin/*.ts` (relative `.ts` imports, no `@/` alias, no `server-only`) so it runs under `node --test`; routes, actions and UI are thin wrappers. Public pages read the DB per request inside `<Suspense>`.

**Tech Stack:** Next.js 16.5 (App Router, `cacheComponents`, standalone), React 19, Tailwind 4, `node:sqlite`, `node:crypto` scrypt, `sharp`, `node:test`.

**Spec:** `docs/superpowers/specs/2026-12-08-admin-panel-design.md`. Before writing any Next code read the matching guide in `node_modules/next/dist/docs/app/` (AGENTS.md: this Next has breaking changes), at least `guides/authentication-with-cache-components.md`, `getting-started/mutating-data.md`, `api-reference/file-conventions/route.md`.

## Global Constraints
- Owner login email: `salimoffical526@gmail.com` via env `ADMIN_EMAIL`; password only via env `ADMIN_PASSWORD` (never in repo, logs, tests, chat). Min 12 characters.
- Storage paths: `DATA_DIR` env, default `<cwd>/.data` locally, `/data` in Docker. `.data/` is git-ignored.
- Sessions: 32 random bytes, only SHA-256 hash stored; cookie `admin_session`, `HttpOnly`, `Secure` in production, `SameSite=Lax`, `Path=/`, 7 days.
- Login limit: 5 failures per 15 minutes per IP and per email; one generic error message.
- Uploads: JPEG/PNG/WebP up to 15 MB, MP4/WebM up to 50 MB (`MAX_VIDEO_MB` env override); images resized to max 2000 px, re-encoded WebP, EXIF stripped.
- Every admin page, action and route calls `requireAdmin()` itself; `/admin` is `noindex` (`X-Robots-Tag` + metadata) and disallowed in robots; `/uploads` stays crawlable.
- No invented content: admin items show only what the owner enters. No fixed prices, ratings or dates.
- Admin UI is English only; keep the site's design tokens (forest/lime/sage, Manrope) and accessible forms (labels, visible focus, 44 px targets).
- Existing hard-coded jobs/projects stay as the seed; with an empty DB the public pages must render exactly as today.
- Commit trailers: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` and `Claude-Session: https://claude.ai/code/session_01EfnV19Rz8MoRsYvZBp4EbD`.

## Review Focus
1. A file named `.jpg` that is really HTML/SVG/EXE, or a video with a forged `Content-Type`: rejected, nothing written.
2. `/uploads/..%2f..%2fapp.db` and similar traversal: 404, never the database.
3. Unauthenticated `GET /admin/*` and `POST /admin/upload`: redirect to login / 401; cross-origin `Origin` on upload: 403.
4. Owner changes `ADMIN_PASSWORD` and restarts: the old password stops working, the new one works; unknown email and wrong password take the same path and message.
5. Quote submitted while the webhook is unset or down: still saved, customer sees success, row marked not forwarded.
6. Deleting media still used by a project/job: refused with a clear message, file kept.
7. Empty DB: public Projects page identical to today (same items, same JSON-LD, same sitemap images).
8. Huge or tiny uploads, zero-byte file, 6th quote photo: clear error, no crash.

---

## File structure
- `src/lib/admin/paths.ts` data/uploads dirs. `db.ts` open + migrations. `password.ts`, `sessions.ts`, `login-limit.ts`, `owner.ts` auth core. `media.ts` sniff/process/store. `content.ts` projects/jobs queries + seed merge. `quotes.ts` quote storage.
- `src/lib/admin/*.test.ts` unit tests beside each module.
- `src/lib/admin/session-cookie.ts` (Next-aware): `requireAdmin()`, `setSessionCookie`, `clearSessionCookie`.
- `src/app/admin/` `layout.tsx` (own `<html>`), `login/page.tsx`, `page.tsx` (dashboard), `media/`, `projects/`, `jobs/`, `quotes/`, `upload/route.ts`, `actions.ts` files per area.
- `src/app/uploads/[...path]/route.ts` file server.
- Modify: `ProjectsGallery.tsx`, `BeforeAfter.tsx`, `[lang]/projects/page.tsx`, `sitemap.ts`, `robots.ts`, `api/quote/route.ts`, `next.config.ts`, `Dockerfile`, `package.json`, `.gitignore`.

---

### Task 1: Test runner, data layer, Docker volume support

**Files:** Create `src/lib/admin/paths.ts`, `db.ts`, `db.test.ts`, `docker-entrypoint.sh`; Modify `package.json`, `.gitignore`, `Dockerfile`, `tsconfig.json`.

**Interfaces:**
- Produces: `dataDir(): string`, `uploadsDir(): string`, `getDb(): DatabaseSync` (singleton per `dataDir()`; WAL, `foreign_keys=ON`, migrations applied), `openDb(dir: string): DatabaseSync` (non-singleton, for tests).
- Tables (created by migration 1, tracked by `PRAGMA user_version`): `users(id INTEGER PK, email TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'owner', created_at INTEGER)`; `sessions(token_hash TEXT PK, user_id INTEGER REFERENCES users ON DELETE CASCADE, expires_at INTEGER)`; `login_failures(key TEXT, at INTEGER)`; `media(id TEXT PK, kind TEXT CHECK in ('image','video'), file TEXT, width INTEGER, height INTEGER, bytes INTEGER, alt_en TEXT, alt_ms TEXT, poster_id TEXT NULL REFERENCES media, created_at INTEGER)`; `projects(id INTEGER PK, media_id TEXT NOT NULL REFERENCES media, kind TEXT, title_en, title_ms, body_en, body_ms, area TEXT, created_at INTEGER)`; `jobs(id INTEGER PK, before_id TEXT NOT NULL REFERENCES media, after_id TEXT NOT NULL REFERENCES media, title_en, title_ms, body_en, body_ms, area TEXT, created_at INTEGER)`; `quotes(id INTEGER PK, created_at INTEGER, locale TEXT, name, contact, postcode, service, size, frequency, message TEXT, status TEXT NOT NULL DEFAULT 'new' CHECK in ('new','quoted','won','lost'), forwarded INTEGER NOT NULL DEFAULT 0, photos TEXT NOT NULL DEFAULT '[]')` (`photos` = JSON array of media ids).
- `media` rows referenced by `projects`/`jobs` use no cascade (deleting a referenced row must fail).

- [ ] **Step 1:** Add `"test": "node --test --experimental-sqlite src/lib/admin/*.test.ts"` to `package.json` (drop the flag if Node 22.23 does not need it); add `"allowImportingTsExtensions": true` to `tsconfig.json`; add `.data/` to `.gitignore`; `npm i sharp@^0.34` (match the version already in `node_modules/sharp`).
- [ ] **Step 2: Write failing test** `db.test.ts`: `openDb(tmpdir)` creates all 7 tables (`sqlite_master` query lists them); opening twice does not rerun migrations (`user_version === 1`); inserting a `projects` row whose `media_id` is missing throws; deleting a `media` row referenced by a project throws.
- [ ] **Step 3:** Run `npm test` → FAIL (module missing).
- [ ] **Step 4:** Implement `paths.ts` and `db.ts` per Interfaces (use `node:sqlite` `DatabaseSync`, `mkdirSync(recursive)` for the dir and `uploads/`).
- [ ] **Step 5:** Run `npm test` → PASS.
- [ ] **Step 6:** Docker: add `RUN apk add --no-cache su-exec`, `ENV DATA_DIR=/data`, copy `docker-entrypoint.sh` (does `mkdir -p /data/uploads && chown -R nextjs:nodejs /data && exec su-exec nextjs "$@"`), remove `USER nextjs`, set `ENTRYPOINT ["/entrypoint.sh"]` and `CMD ["node","server.js"]`. Reason: a fresh Coolify volume is root-owned.
- [ ] **Step 7:** `npm run build` exits 0. Commit `feat(admin): sqlite data layer and docker volume support`.

### Task 2: Auth core (passwords, sessions, login limit, owner bootstrap)

**Files:** Create `password.ts`, `sessions.ts`, `login-limit.ts`, `owner.ts` + one `.test.ts` each in `src/lib/admin/`.

**Interfaces:**
- Consumes: `openDb(dir)` from Task 1.
- Produces:
  - `hashPassword(pw: string): string` → `scrypt$<N>$<saltB64>$<hashB64>`; `verifyPassword(pw: string, stored: string): boolean` (constant-time; false for malformed `stored`).
  - `createSession(db, userId: number, now = Date.now()): { token: string; expiresAt: number }`; `getSessionUser(db, token: string, now = Date.now()): { id: number; email: string; role: string } | null` (expired → null and row deleted); `deleteSession(db, token: string): void`.
  - `loginAllowed(db, keys: string[], now = Date.now()): boolean`; `recordLoginFailure(db, keys: string[], now = Date.now()): void`; `clearLoginFailures(db, keys: string[]): void`. 5 failures inside 15 minutes blocks that key.
  - `ensureOwner(db, env: { ADMIN_EMAIL?: string; ADMIN_PASSWORD?: string }): "created" | "updated" | "unchanged" | "skipped"`: creates the owner when no user exists; on later calls updates email/hash if the env values no longer match; `skipped` if either env var missing or password < 12 chars.
  - `authenticate(db, email: string, password: string): { id: number; email: string } | null`: always runs one scrypt verify (against a dummy hash for unknown email) so timing matches.

- [ ] **Step 1: Write failing tests:** `verifyPassword(pw, hashPassword(pw))` true, wrong pw false, `verifyPassword("x","garbage")` false, two hashes of one password differ; session round-trip returns the user, `now` beyond `expiresAt` returns null, token is not stored in plaintext (`SELECT token_hash` ≠ token), `deleteSession` then lookup null; 5 recorded failures → `loginAllowed` false, a 6th minute-16 call → true, other key unaffected; `ensureOwner` returns `created` then `unchanged`, then `updated` after env password changes and `authenticate` accepts only the new one, `skipped` for an 8-char password; `authenticate` with unknown email returns null.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** Implement the four modules (scrypt N=16384, r=8, p=1, 16-byte salt, 64-byte key via `crypto.scryptSync`; `crypto.timingSafeEqual`). **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(admin): password hashing, sessions, login limit, owner bootstrap`.

### Task 3: Admin shell, login, logout, guard

**Files:** Create `src/lib/admin/session-cookie.ts`, `src/app/admin/layout.tsx`, `login/page.tsx`, `login/actions.ts`, `page.tsx`, `AdminNav.tsx`; Modify `next.config.ts` (header `X-Robots-Tag: noindex, nofollow` for `/admin/:path*`), `src/app/robots.ts` (disallow `/admin/`).

**Interfaces:**
- Consumes: Task 1 `getDb`, Task 2 functions.
- Produces: `requireAdmin(): Promise<{ id: number; email: string }>` (reads cookie, redirects to `/admin/login` when missing/invalid); `setSessionCookie(token: string, expiresAt: number): Promise<void>`; `clearSessionCookie(): Promise<void>`; `export async function loginAction(prev: {error?: string}, form: FormData): Promise<{error?: string}>`; `logoutAction(): Promise<void>`; `getClientIp(h: Headers): string`.
- Layout: `src/app/admin/layout.tsx` is its own root (`<html lang="en">`, imports `../globals.css` and the Manrope font); metadata `robots: {index:false, follow:false}`; nav links Dashboard, Media, Projects, Jobs, Quotes, Log out.
- `getDb()` + `ensureOwner(getDb(), process.env)` run once on first admin request (module-level guard).

- [ ] **Step 1:** Read the Next guides listed at the top (cookies, Server Actions, `useActionState`, Suspense rule for `cookies()` under `cacheComponents`).
- [ ] **Step 2:** Implement the files. Login action: build keys `[ip:<ip>, email:<lowercased email>]`; if `!loginAllowed` return `{error: "Too many attempts. Try again in 15 minutes."}`; `authenticate` fail → `recordLoginFailure` + `{error: "Email or password is incorrect."}`; success → `clearLoginFailures`, `createSession`, `setSessionCookie`, `redirect("/admin")`. Dashboard shows counts (media, projects, jobs, new quotes). Wrap request-time reads in `<Suspense>` as the guide requires.
- [ ] **Step 3: Verify (dev server, `ADMIN_EMAIL=salimoffical526@gmail.com ADMIN_PASSWORD=<local throwaway>` in the shell only):** `curl -i localhost:3000/admin` → 307 to `/admin/login`; login page has `X-Robots-Tag: noindex`; wrong password shows the generic error, 6th attempt shows the lockout; correct login lands on the dashboard; logout returns to login and `/admin` redirects again. `npm run build` exits 0.
- [ ] **Step 4:** Commit `feat(admin): login, logout and guarded dashboard`.

### Task 4: Media storage, upload route, file server

**Files:** Create `src/lib/admin/media.ts`, `media.test.ts`, `src/app/admin/upload/route.ts`, `src/app/uploads/[...path]/route.ts`.

**Interfaces:**
- Consumes: `getDb`, `uploadsDir`, `requireAdmin`-style session check (route handlers call a non-redirecting `getAdminOrNull(): Promise<User|null>` exported from `session-cookie.ts`).
- Produces in `media.ts`:
  - `sniffMedia(buf: Buffer): "jpeg"|"png"|"webp"|"mp4"|"webm"|null` (magic bytes: `FF D8 FF`; `89 50 4E 47`; `RIFF....WEBP`; `ftyp` at offset 4; `1A 45 DF A3`).
  - `processImage(buf: Buffer): Promise<{ buf: Buffer; width: number; height: number }>` (sharp: `rotate()`, fit inside 2000×2000 without enlargement, WebP q82, no metadata).
  - `storeMedia(db, input: { bytes: Buffer; altEn?: string; altMs?: string; maxVideoBytes?: number }): Promise<{ id: string; kind: "image"|"video"; file: string }>` (throws `UploadError` with `code: "type"|"too_large"|"empty"`; random 16-hex id; file `<id>.webp|.mp4|.webm`; writes under `uploadsDir()`).
  - `deleteMedia(db, id: string): { ok: true } | { ok: false; reason: "in_use" }`; refuses when referenced by projects/jobs/quotes/poster.
  - `resolveUploadPath(segments: string[]): string | null` (only `^[a-f0-9]{16}\.(webp|mp4|webm)$` single segment; else null).
- Routes: `POST /admin/upload` (multipart fields `file`, `altEn`, `altMs`): 401 without session, 403 when `Origin` host ≠ `Host`, 400/413 with `{error: code}`, 200 `{id, kind, file}`. `GET /uploads/[...path]`: 404 for null path/missing file; `Cache-Control: public, max-age=31536000, immutable`, `X-Content-Type-Options: nosniff`, correct `Content-Type`, `Accept-Ranges` + single-range support for video.

- [ ] **Step 1: Write failing tests:** `sniffMedia` identifies a real 1×1 JPEG/PNG/WebP fixture generated with sharp, an MP4 header fixture, and returns null for `<html>` bytes, an SVG, and an empty buffer; `storeMedia` with HTML bytes throws `UploadError{code:"type"}` and writes no file; a 16 MB image throws `too_large`; a stored PNG comes back as `.webp` with width ≤ 2000; `deleteMedia` returns `in_use` when a project references it and succeeds otherwise (file removed); `resolveUploadPath(["..","app.db"])`, `["a/b"]`, `["abc.webp"]` → null, `["0123456789abcdef.webp"]` → a path inside `uploadsDir()`.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** Implement `media.ts` and both route handlers. **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Verify with curl against the dev server:** upload without cookie → 401; with cookie and wrong `Origin` → 403; with cookie and a JPEG → 200 and `GET /uploads/<file>` returns 200 `image/webp` with `nosniff`; `GET /uploads/..%2f..%2fapp.db` → 404; a text file renamed `x.jpg` → 400.
- [ ] **Step 6:** Commit `feat(admin): media upload, validation and file serving`.

### Task 5: Media library UI

**Files:** Create `src/app/admin/media/page.tsx`, `UploadForm.tsx` (client), `actions.ts`; export `listMedia(db): MediaRow[]` and `updateMediaAlt(db, id, altEn, altMs)` from `media.ts` (+ tests for both).

**Interfaces:** `MediaRow = { id: string; kind: "image"|"video"; file: string; width: number|null; height: number|null; bytes: number; altEn: string; altMs: string; createdAt: number }`. Actions: `deleteMediaAction(form: FormData)` (guard first; on `in_use` returns message "Used by a project or job; remove it there first."), `saveAltAction(form: FormData)`.

- [ ] **Step 1: Tests** for `listMedia` (newest first, camelCase mapping) and `updateMediaAlt`. **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Build the page: grid of thumbnails (images via `<img src="/uploads/...">`, videos via `<video preload="metadata" controls>`), upload form with file picker + EN/MS alt fields, upload progress via `fetch` and `router.refresh()`, per-item delete and alt edit. Labels, errors in an `aria-live` region.
- [ ] **Step 4: Verify in the browser (Playwright or the dev server):** upload a photo and a small MP4, both appear; deleting works; error shown for a text file.
- [ ] **Step 5:** Commit `feat(admin): media library`.

### Task 6: Projects and jobs management

**Files:** Create `src/lib/admin/content.ts`, `content.test.ts`, `src/app/admin/projects/{page,new/page,[id]/page,actions}.tsx|ts`, same for `jobs`.

**Interfaces:**
- Consumes: media ids from Task 4.
- Produces in `content.ts` (types mirror `src/config/projects.ts` / `jobs.ts`; add optional `video?: { src: string; poster?: string }` to `Project` in `src/config/projects.ts`):
  - `listProjects(db): Project[]`, `createProject(db, input: ProjectInput): number`, `updateProject(db, id, input)`, `deleteProject(db, id)`; `ProjectInput = { mediaId: string; kind: Project["kind"]; titleEn; titleMs; bodyEn; bodyMs; area?: string }`.
  - `listJobs(db): Job[]`, `createJob/updateJob/deleteJob` with `JobInput = { beforeId; afterId; titleEn; titleMs; bodyEn; bodyMs; area?: string }`.
  - `allProjects(db): Project[]` = DB projects (newest first) then seed `projects`; `allJobs(db): Job[]` likewise. A DB project whose media is a video sets `video.src = "/uploads/<file>"` and `image` = its poster file if set, else `""`.
  - Validation: titles/bodies EN and MS required, ≤ 120 / ≤ 400 chars, `mediaId` must exist, jobs require two image-kind media; throws `ContentError` with `fields`.

- [ ] **Step 1: Failing tests:** `allProjects` on an empty DB deep-equals the seed `projects`; after `createProject` the new item is first and the seed follows; a video project exposes `video.src`; `allJobs` on empty DB deep-equals seed `jobs`; `createJob` with a video media id throws `ContentError`; `createProject` with missing Malay title throws; `deleteProject` then `deleteMedia` succeeds.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Admin pages: list with edit/delete, form with media picker (select from library thumbnails), kind select (labels from `kindLabels`), EN/MS fields, optional area. Server Actions validate via `content.ts`, guard first, `redirect` back to list.
- [ ] **Step 4: Verify in browser:** create a project with a photo, a project with a video, and a job with two photos; edit and delete each.
- [ ] **Step 5:** Commit `feat(admin): manage projects and before/after jobs`.

### Task 7: Public pages read admin content

**Files:** Modify `src/components/ProjectsGallery.tsx`, `BeforeAfter.tsx`, `src/app/[lang]/projects/page.tsx`, `src/app/sitemap.ts`; Create `src/lib/content-server.ts` (`import "server-only"`; `getProjects()` / `getJobs()` → `connection()` then `allProjects(getDb())` / `allJobs(getDb())`).

**Interfaces:** `ProjectsGallery` and `BeforeAfterGrid` take new props `projects: Project[]` / `jobs: Job[]` instead of importing the arrays; a small async server wrapper component `ProjectsSections({ lang })` loads data and renders both inside `<Suspense fallback={<same sections built from the seed arrays>}>`. Gallery dialog shows `<video controls preload="none" poster>` when `project.video` is set; cards for videos show the poster (or a `<video preload="metadata" muted>` first frame) with a visible "Video" label.

- [ ] **Step 1:** Refactor components to props, keep seed fallback; JSON-LD `imagesLd` and `sitemap.ts` `jobImages` use `getJobs()` (admin job images only get `ImageObject` with the owner's alt text; width/height from the media row; no creator claim beyond `site.name`; videos get no `VideoObject`). If `sitemap.ts` cannot read at request time under `cacheComponents`, move it to a route handler per the docs.
- [ ] **Step 2: Verify:** with an empty DB `curl` of `/ms/projects` and `/sitemap.xml` matches a copy saved from `main` before this task (save the baseline first; diff must be empty); after adding items in admin they appear in both languages immediately, in `/sitemap.xml` image entries, and the video plays in the dialog; `npm run build` exits 0.
- [ ] **Step 3:** Commit `feat: show admin-managed projects, jobs and videos on public pages`.

### Task 8: Quote inbox

**Files:** Create `src/lib/admin/quotes.ts`, `quotes.test.ts`, `src/app/admin/quotes/{page,[id]/page,actions}.tsx|ts`; Modify `src/app/api/quote/route.ts`.

**Interfaces:**
- Produces: `saveQuote(db, input: { locale; name; contact; postcode; service; size; frequency; message; photos: { name: string; dataUrl: string }[] }): Promise<number>` (decodes each data URL, runs `storeMedia`, stores ids in `photos`); `markQuoteForwarded(db, id: number): void`; `listQuotes(db, status?: QuoteStatus): QuoteRow[]`; `getQuote(db, id): QuoteRow & { photoFiles: string[] } | null`; `setQuoteStatus(db, id, status: QuoteStatus): void`; `deleteQuote(db, id): void` (also deletes its photos).
- Route change: after validation and before the webhook, `await saveQuote(...)`; webhook missing or failing no longer fails the request: respond `{ ok: true }` once saved; set `forwarded` only on webhook success. If saving itself throws, respond 500 `{ ok:false, error:"unavailable" }`.

- [ ] **Step 1: Failing tests:** `saveQuote` writes a row, one media file per photo, status `new`, `forwarded=0`; `setQuoteStatus` rejects values outside the four; `deleteQuote` removes row and files; `listQuotes("new")` filters.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Route change + admin pages (list with status filter and "new" count badge, detail with contact as `tel:` / WhatsApp link, photos, status buttons, delete with confirm page, not `window.confirm`).
- [ ] **Step 4: Verify with curl** posting a valid payload (one small base64 JPEG, correct human check, `ms` ≥ 3000): with `QUOTE_WEBHOOK_URL` unset → `{ok:true}` and the row appears in `/admin/quotes`; with the webhook pointing at a closed port → still `{ok:true}`, `forwarded=0`; invalid payload still 422; sixth call from one IP → 429.
- [ ] **Step 5:** Commit `feat(admin): save quote requests and add quote inbox`.

### Task 9: Deploy, docs, live verification

**Files:** Create `docs/admin-setup.md` (owner steps, backup, password change, supported file types, MP4 H.264 advice for videos, size limits); Modify `README.md` env section.

- [ ] **Step 1:** Run full checks: `npm test`, `npm run lint` (only the pre-existing `QuoteForm` `setState`-in-effect error may remain), `npm run build`; start the production build with `DATA_DIR` set and re-run the Task 3, 4, 8 curl checks against it.
- [ ] **Step 2:** `git push origin main`.
- [ ] **Step 3 (owner, guided by me in Coolify):** add persistent storage mounted at `/data`; set `ADMIN_EMAIL=salimoffical526@gmail.com` and `ADMIN_PASSWORD` (the owner types it, I never do); Redeploy.
- [ ] **Step 4: Live verification:** `/admin` redirects to login; login works for the owner; a test upload survives a second redeploy (proves the volume); `/ms/projects` shows it; headers on `/admin` include noindex; `/uploads/..%2f..%2fapp.db` → 404. Delete the test content afterwards.
- [ ] **Step 5:** Commit `docs: admin setup guide`, push, report results and remaining owner tasks.

---

## Self-review
- Spec coverage: login/staff-ready schema (T1-3), media (T4-5), projects/jobs EN+MS (T6), public refresh + SEO (T7), quote inbox + webhook fallback (T8), volume/env/backup/rollout (T1, T9). Phase 2 text editing is intentionally out of this plan.
- Deviation from spec noted: public reads are per-request (`connection()` in `<Suspense>`), not cache-tagged; the spec was amended to match.
- Types: `getDb/openDb`, `ProjectInput/JobInput`, `MediaRow`, `QuoteStatus` defined once and reused by name.
