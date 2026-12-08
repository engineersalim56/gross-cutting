# Content decisions and rewrite options

Status: draft options, not approved, nothing changed on the site. Items marked OWNER need a fact only you have.

## Decisions needed from the owner
1. Typical cutting frequency to publish (one range for FAQ and Plans). OWNER
2. Starting price or range per property type, with what it covers. If none, keep "quote-based". OWNER
3. Confirm: written scope before work, no surprise visits, rain rescheduling policy. OWNER
4. Confirm all 12 services and the four areas are currently covered. OWNER
5. Photo ownership for the Projects page. OWNER
6. Keep or drop the "part-time cutter" line in the About story. OWNER
7. Malaysian phone number, email and hours. OWNER
8. Legal review of the privacy-law wording. LEGAL

## Rewrite options (from the claim ledger only)

### /quote meta description (remove the unsupported timing claim)
- Current: "Send your location and a few photos to get a grass cutting quote for your lawn, compound or vacant lot. The form takes about a minute to fill in."
- Option: "Send your location and a few photos to get a grass cutting quote for your lawn, compound or vacant lot. We reply on WhatsApp or by phone to confirm the scope."
- Source facts: quote.success text on the form ("will contact you on WhatsApp or phone to confirm the quote").

### /privacy meta description (hold the legal reference until reviewed)
- Current: "What personal details you send us through the quote form, why we ask for them, and how we use and protect them under Malaysian privacy law."
- Option: "What personal details you send us through the quote form, why we ask for them, and how we use and protect them."

### FAQ: cost answer (two versions)
- If no price is available: "The price depends on the size of the area, how overgrown it is, how often you need visits, and whether grass collection is needed. We quote after seeing your photos and location, and the quote says exactly what is included."
- If the owner supplies a figure: "Visits start from [RM amount, OWNER] for [property type, OWNER]. The final price depends on the size of the area, how overgrown it is and how often you need visits. We confirm it from your photos before any work starts." (placeholder, do not publish with brackets)

### FAQ and Plans: one frequency range
- Placeholder: "In Klang Valley's climate, grass usually needs cutting every [OWNER range]; more often in the rainy season. We suggest a schedule after seeing your photos." Use the same sentence in the Plans guide.

## Acceptance criteria
- Every "unknown" row in `content-review.md` is confirmed, reworded or removed.
- Titles and meta descriptions stay unique across all 10 pages in both locales (checked by reading `seoText`).
- Visible copy matches the schema and WhatsApp text for business name and services.
- Human review of English and a native Malay review before publishing.
- Rendered mobile check of the changed pages and a link check.
- Measurement: Search Console queries and clicks per page after Search Console is connected; compare only with a valid before/after window.

## Owners
Facts and approval: site owner. Copy edits: code (`src/dictionaries`, `src/lib/seo.ts`). Legal wording: owner or counsel. Markdown mirrors: code, after copy is approved.

## Applied 2026-12-08 (owner answers)
- Pricing is based on the visit details and the photos or videos sent (FAQ cost answer and Services pricing text, EN and MS). The quote form still accepts photos only; videos go by WhatsApp.
- FAQ frequency: once a week, once every two weeks or once a month (EN and MS). Matches the Plans page options.
- Owner confirmed: no surprise visits, rain rescheduling, and the four service areas. These claims stay as written.
- Meta fixes: removed "about a minute" (quote, EN and MS) and "under Malaysian privacy law" (privacy, EN).
- Still open: confirm all 12 services, photo ownership, Malaysian phone and hours, Malay native review.
