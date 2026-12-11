import { NextResponse } from "next/server";
import { isLocale, site } from "@/config/site";
import { getDb } from "@/lib/admin/db";
import { countQuotesSince, markQuoteForwarded, saveQuote } from "@/lib/admin/quotes";


// Simple per-IP limit: at most 5 submissions per 10 minutes (resets when the server restarts).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Site-wide cap on saved requests per hour: real traffic is far lower, and it stops a spoofed-IP flood filling the disk.
const MAX_SAVED_PER_HOUR = 40;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors leave this empty. Pretend success for bots.
  if (clean(body.website, 200) !== "") {
    return NextResponse.json({ ok: true });
  }

  // Human check: answer must match the sum sent, and the form must have been open for a few seconds.
  const human = (body.human ?? {}) as { a?: unknown; b?: unknown; answer?: unknown; ms?: unknown };
  const sumOk = Number.isFinite(Number(human.a)) && Number.isFinite(Number(human.b)) && Number(human.a) + Number(human.b) === Number(human.answer);
  if (!sumOk || Number(human.ms) < 3000) {
    return NextResponse.json({ ok: false, error: "human_check", fields: { human: "invalid" } }, { status: 422 });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const name = clean(body.name, 80);
  const contact = clean(body.contact, 25);
  const service = clean(body.service, 100);
  const locale = clean(body.locale, 5);
  const digits = contact.replace(/\D/g, "");
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "required";
  if (!/^\+?[0-9 ()-]+$/.test(contact) || digits.length < 8 || digits.length > 15) errors.contact = "invalid";
  if (!service) errors.service = "required";

  // Photos are optional: up to 5 images sent as data URLs (the form shrinks them first).
  const rawPhotos = Array.isArray(body.photos) ? body.photos : [];
  const photos: { name: string; dataUrl: string }[] = [];
  for (const item of rawPhotos.slice(0, 5)) {
    const entry = (item ?? {}) as { name?: unknown; dataUrl?: unknown };
    const dataUrl = typeof entry.dataUrl === "string" ? entry.dataUrl : "";
    if (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(dataUrl) && dataUrl.length <= 3_000_000) {
      photos.push({ name: clean(entry.name, 80) || "photo.jpg", dataUrl });
    }
  }
  if (rawPhotos.length > 5 || (rawPhotos.length > 0 && photos.length < 1)) errors.photos = "invalid";
  if (body.consent !== true) errors.consent = "required";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, error: "invalid", fields: errors }, { status: 422 });
  }

  const submittedAt = new Date().toISOString();
  const safeLocale = isLocale(locale) ? locale : site.defaultLocale;
  const postcode = clean(body.postcode, 40);
  const size = clean(body.size, 60);
  const frequency = clean(body.frequency, 60);
  const message = clean(body.message, 1000);

  try {
    if (countQuotesSince(getDb(), Date.now() - 3600_000) >= MAX_SAVED_PER_HOUR) {
      return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
    }
  } catch (error) {
    console.error("quote: cap check failed", error);
  }

  // Save first: the request is kept in the admin inbox even if the webhook is missing or down.
  let quoteId: number;
  try {
    quoteId = await saveQuote(getDb(), { locale: safeLocale, name, contact, postcode, service, size, frequency, message, photos });
  } catch (error) {
    console.error("quote: could not save", error);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 500 });
  }

  const webhook = process.env.QUOTE_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ ok: true });

  const payload = {
    source: "website",
    locale: safeLocale,
    submittedAt,
    name,
    contact,
    postcode,
    service,
    size,
    frequency,
    message,
    photoCount: photos.length,
    photos,
    consent: true,
  };

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) markQuoteForwarded(getDb(), quoteId);
    else console.error("quote: webhook responded", res.status);
  } catch (error) {
    console.error("quote: webhook failed", error);
  }

  return NextResponse.json({ ok: true });
}
