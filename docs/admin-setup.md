# Admin panel: setup and daily use

The admin lives at `/admin` on the same site (https://grasscutandclean.com/admin). It is not listed in search engines and not linked from the public pages.

## One-time setup in Coolify

1. **Persistent storage.** In the application, open *Storage* (Persistent Storage) and add a volume mounted at `/data`. Without it, the database and every uploaded photo and video are lost on each redeploy.
2. **Environment variables** (Runtime, not build-only):
   - `ADMIN_EMAIL` = `salimoffical526@gmail.com`
   - `ADMIN_PASSWORD` = a password you choose, at least 12 characters. Type it yourself in Coolify; do not share it in chat.
   - Optional: `MAX_VIDEO_MB` (default 50) to change the largest video allowed.
   - Already used by the site: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP`, `QUOTE_WEBHOOK_URL`.
3. **Redeploy.** The owner account is created on first start.
4. Open `/admin`. Your browser shows its own small sign-in box: enter the email and password above.

Sign-in uses the browser's own prompt, not a page with a password form, because Google Safe Browsing flagged the old login page as "Deceptive pages". To sign out fully, use Sign out and then close the browser, since the browser remembers the prompt until it is closed.

## Changing the password

Change `ADMIN_PASSWORD` in Coolify and redeploy. The account is updated on start and all existing logins are signed out. Changing `ADMIN_EMAIL` works the same way.

## What you can do

- **Media**: upload photos and videos, set a short description (alt text) in English and Malay, choose a cover image for a video.
- **Projects**: add a photo or video with an English and Malay title and text. It appears at the top of the Projects page and can be filtered like the others.
- **Before and after**: pick a before photo and an after photo, add EN/MS text. It appears in the "Before and after" section and on the home page (newest six).
- **Quotes**: every request from the quote form is saved here with its photos. Mark it New, Quoted, Won or Lost; call or WhatsApp the customer from the detail page. Requests are saved even if `QUOTE_WEBHOOK_URL` is missing or down.

Changes show on the public site immediately (no redeploy).

## Files and limits

| Type | Accepted | Limit |
| --- | --- | --- |
| Photos | JPEG, PNG, WebP | 15 MB each. Resized to at most 2000 px, converted to WebP, location data removed. |
| Videos | MP4, WebM | 50 MB each (`MAX_VIDEO_MB`). Stored as uploaded. |

Anything else (SVG, HTML, PDF, GIF) is rejected, based on the file's content and not its name.

**Video advice:** export MP4 with H.264 video and AAC audio, ideally 1080p or smaller, under 30 seconds. That plays on every phone and browser. Phone videos are often much larger than 50 MB, so trim or export at lower quality first. A photo is not created from a video automatically: pick a cover image on the Media page so the Projects grid shows a picture first.

A photo or video that is used by a project, a job, or a quote cannot be deleted from Media. Delete or edit the item that uses it first.

## Backup

Everything is in the `/data` volume: `app.db` (the database) and `uploads/` (all photos and videos). Back up that whole folder. Coolify can schedule volume backups, or copy it from the server (for example `rsync` or `tar` the volume directory). To restore, put the files back in `/data` and redeploy.

## Security notes

- Log in is limited to 5 wrong attempts per 15 minutes per address and per email.
- Sessions last 7 days and use a secure cookie in production.
- Only the owner account exists today. The database already has a role column so staff accounts can be added later.
