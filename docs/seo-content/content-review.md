# Content review: grasscutandclean.com (English copy)

Status: provisional, pending owner review. Date: 2026-12-08. Reviewer: Claude (editorial review, no live crawl, no Search Console or keyword data).

## Scope and evidence
- Reviewed: every English string in `src/dictionaries/{en,pages-en,more-en}.ts`, the per-page title and meta-description table in `src/lib/seo.ts` (both locales), `src/config/site.ts`.
- Not reviewed: rendered mobile layout this turn, live HTML, Malay copy quality (compared for structure only), images, schema.
- Reader task: a Klang Valley property owner or manager who wants grass cut and needs to decide whether to send a quote request.
- Page purpose: get a qualified WhatsApp or form enquiry, then a recurring booking.

## What works (observed in the copy)
- Direct, conditional answers in the FAQ (quote from photos, rain, rescheduling, areas, collection) that keep their qualifiers.
- Each service card states what it includes, who it suits and what it excludes. This matches the brief's "no implied services" rule.
- Honest pricing stance: no invented prices, "quote after we see your site".
- No fake reviews, counters or awards anywhere in the copy.
- Meta descriptions are unique per page, name the page, and carry a concrete detail (areas, services, "from photos").

## Claim ledger
| Claim in the copy | Where | Label | Needs |
| --- | --- | --- | --- |
| Serves Petaling Jaya, Shah Alam, Puchong, Subang Jaya | site config, FAQ, areas | approved positioning | owner confirms current coverage |
| 12 services (ponds, drains, canal-side, roadside, government sites, leaf blowing) | services page, quote form | approved positioning | owner confirms each is really offered and equipped |
| Weekly, fortnightly, monthly visits; also daily or several a week (Plans page only) | FAQ, Plans | approved positioning | owner confirms; daily is missing from other pages |
| "Scope confirmed in writing before work starts" | Services page | unknown | owner confirms this is the real process |
| "Pricing agreed up front, with no surprise visits" | Recurring section | unknown | owner confirms policy |
| Reschedules for rain, messages before changing a date | FAQ, About | unknown | owner confirms policy |
| "Real jobs from our team, shown as taken" | Projects | unknown | owner confirms photo ownership (open since earlier) |
| Grass "often needs cutting every two to four weeks" | FAQ | editorial interpretation | conflicts with Plans guide, see finding 2 |
| "Takes about a minute to fill in" | /quote meta description | unknown | no timing evidence; photo upload may take longer |
| "under Malaysian privacy law" | /privacy meta description | unknown (legal) | legal review before keeping |
| "the usual answer is a part-time cutter who is hard to book and harder to rely on" | About story | editorial interpretation | owner decides whether to keep a claim about other cutters |
| Hours | footer | placeholder | owner supplies real hours |
| Phone, email | contact page | placeholder | owner supplies Malaysian number (schema still carries a +92 number per the 2026-12-08 SEO audit) |

## Findings, in priority order

### 1. Important: the cost question has no number or range
FAQ "How much does grass cutting cost in Malaysia?" is the highest-intent question on the site and the answer only lists factors. This is honest, but a searcher cannot tell whether the service is in their budget before spending effort on photos. Opportunity: if the owner can supply a real starting price or typical range per property type, publish it with its scope and date. Until then keep the factors and add what a quote contains (size, condition, frequency, collection). Do not invent figures.

### 2. Important: visit-frequency advice differs between pages
FAQ says every two to four weeks (faster in rain). The Plans guide says every two weeks to weekly for residential lawns in the growing season and weekly for a manicured look. A reader or an AI answer could quote either. Pick one range and use it in both; the owner knows what actually works for local grass.

### 3. Important: unverified process promises are stated as fact
"Confirmed in writing", "no surprise visits", rain rescheduling and "we message you before changing a date" are commitments. If the real process is a WhatsApp message, say that. These are the lines a customer would hold the business to.

### 4. Moderate: two meta-description claims are unsupported
`/quote` ("about a minute") and `/privacy` ("under Malaysian privacy law"). Rewrite options are in `content-decisions.md`.

### 5. Moderate: daily visits appear only on the Plans page
Home, Services, FAQ and Recurring all say weekly, fortnightly or monthly. Either mention "larger sites can have several visits a week" in those places or leave it as a Plans-only custom option on purpose.

### 6. Moderate: brand name varies
"Malaysia Grass Cutting & Cleaning" (business name) versus "Malaysia Grass Cutting" in several titles. Short form in titles is a space decision, but pick one and keep it identical in schema, titles, footer and WhatsApp text so one entity is clear.

### 7. Moderate: two sources of title and description
`dictionaries/en.ts` `meta` and `seoText` in `src/lib/seo.ts` both hold home-page text, and `seoText` wins. The older text can drift. Keep one source.

### 8. Opportunity: natural search language is untested
The copy already uses "grass cutting", "lawn mowing", "lalang", "overgrown", and the Malay side "potong rumput". "Garden maintenance" and "grass cutting price" appear only indirectly. No Malaysian demand data was gathered, so treat these as hypotheses to validate (Search Console queries once connected) before changing headings.

### 9. Opportunity: local proof is thin
The areas page lists four town names. Real neighbourhoods served, response time and recent job locations would help, but only with owner-supplied facts. No reviews exist yet; do not add review markup or testimonials until real ones do.

### 10. Opportunity: questions the FAQ does not answer
Searchers often ask whether you bring your own equipment, work weekends, haul away clippings, or need someone home. These are unknown, so ask the owner rather than draft answers.

## Locale notes
Malay is the default locale and mirrors the English structure. A native Malay reviewer has not checked tone, spelling or terms. Meta descriptions for both locales make the same page-specific claims, so findings 4 and 5 apply to both.

## Public Markdown profile (owner-defined delivery requirement)
`/llms.txt` exists and, per the 2026-12-08 audit, lists English pages only. `/sitemap.md`, topic maps and per-page `.md` bodies do not exist yet. This review does not claim whole-site Markdown coverage. Building them needs your go-ahead and the reviewed copy above settled first, so the `.md` text matches the HTML. This is the owner's profile, not a Google requirement, and it does not guarantee crawling or citation.

## Limitations
No live rendering, accessibility or mobile check was run in this pass. No keyword, Search Console, analytics or competitor-SERP data. Facts marked "unknown" above were not verified with the owner.
