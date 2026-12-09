"use client";

import { useId, useState } from "react";
import Link from "next/link";

type Item = { q: string; a: string };
const CATS = ["quote", "quote", "service", "service", "service", "areas", "booking", "booking", "booking"] as const;
type Cat = "all" | (typeof CATS)[number];

// FAQ with a category filter and a bordered accordion card.
export function FaqSection({
  items,
  lang,
  limit,
  title,
  intro,
  eyebrow,
  moreLabel,
}: {
  items: Item[];
  lang: "en" | "ms";
  limit?: number;
  title: string;
  intro: string;
  eyebrow: string;
  moreLabel?: string;
}) {
  const ms = lang === "ms";
  const id = useId();
  const [cat, setCat] = useState<Cat>("all");
  const labels: Record<Cat, string> = ms
    ? { all: "Semua soalan", quote: "Harga dan sebut harga", service: "Perkhidmatan", areas: "Kawasan", booking: "Tempahan dan jadual" }
    : { all: "All questions", quote: "Pricing and quotes", service: "Services", areas: "Areas", booking: "Booking and scheduling" };

  const tagged = items.map((it, i) => ({ ...it, cat: CATS[i] ?? "service" }));
  const filtered = tagged.filter((it) => cat === "all" || it.cat === cat);
  const shown = limit && cat === "all" ? filtered.slice(0, limit) : filtered;

  return (
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p className="border-l-4 border-lime pl-3 text-sm font-semibold text-forest-deep">{eyebrow}</p>
        <h2 className="mt-4 text-3xl font-bold leading-tight text-forest md:text-5xl">{title}</h2>
        <p className="mt-4 max-w-md text-body">{intro}</p>
        <label htmlFor={id} className="mt-8 block text-sm font-semibold text-charcoal">
          {ms ? "Pilih topik" : "Choose a topic"}
        </label>
        <div className="relative mt-2 max-w-xs">
          <select
            id={id}
            value={cat}
            onChange={(e) => setCat(e.target.value as Cat)}
            className="min-h-12 w-full appearance-none rounded-xl border border-border bg-white px-4 pr-10 text-charcoal"
          >
            {(Object.keys(labels) as Cat[]).map((c) => (
              <option key={c} value={c}>{labels[c]}</option>
            ))}
          </select>
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-forest" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </div>
        {moreLabel && (
          <Link href={`/${lang}/faq`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
            {moreLabel} →
          </Link>
        )}
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {shown.map((item) => (
          <details key={item.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-charcoal transition hover:bg-sage/60">
              {item.q}
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-forest transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
            </summary>
            <p className="px-5 pb-5 text-body">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
