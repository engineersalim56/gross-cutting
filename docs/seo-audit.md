# SEO, local, image and AEO/GEO audit

Status: completed for the code and the public pages. Scope: grasscutandclean.com, English and Bahasa Malaysia, 10 pages each. No ranking is guaranteed. No Search Console, analytics, Google Business Profile or crawl-log access was available, so index status, queries and Local Pack position are unknown.

## Confirmed in code (fixed in this pass)
| Issue | Where | Fix |
|---|---|---|
| Service-card images shared one generic alt on home and services pages | `src/app/[lang]/page.tsx`, `src/app/[lang]/services/page.tsx` | Unique alt from service name plus the real job description |
| No social preview image (og:image, twitter:image) | `src/app/` | `opengraph-image.jpg` and `twitter-image.jpg` with alt text |
| Thin LocalBusiness data | home page | Added description, image, address region and country; added WebSite entity linked by `@id` |
| No Service entities | services page | Service graph linked to the business `@id`, with service area |
| FAQ answer on areas did not name the areas | `src/dictionaries/en.ts`, `ms.ts` | Names the four areas, for direct-answer extraction |
| Headings lacked service and place words | `src/dictionaries/*` | Section headings now carry "grass cutting" and "Klang Valley" naturally |
| No machine-readable site summary | `src/app/llms.txt/route.ts` | Plain `/llms.txt` that matches the visible pages (not a ranking factor) |

## Already sound
Server-rendered pages, one H1 per page, canonical and hreflang with x-default from one function (`src/lib/seo.ts`), hand-written titles and descriptions, robots allows crawling and blocks `/api/`, XML sitemap with alternates and job images, permanent redirect `/` to `/en`, descriptive WebP file names with width and height.

## Needs the owner (cannot be done in code)
1. Google Business Profile as a service-area business (Selangor areas), verified. This is the biggest lever for local results.
2. Bing Places, and the same name, phone and website everywhere.
3. Real phone, WhatsApp, email and hours in the Coolify environment variables, then redeploy. Until then the structured data has no phone or email.
4. Search Console and Bing Webmaster Tools: verify grasscutandclean.com and submit `/sitemap.xml`.
5. Real customer reviews with permission, then add them to `src/config/reviews.ts`.
6. Real job location per photo (area name) so area pages can be written with unique, true content.

## Not done on purpose
- Area pages for each town: they need real local content; thin copies would hurt.
- Public Markdown copy of every page and `/sitemap.md`: owner-defined option, not a search-engine requirement; only `llms.txt` was added.
- Invented prices, reviews, ratings, hours or street address.
