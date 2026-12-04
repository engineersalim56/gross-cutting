"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { whatsappLink, type Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";

const field = "mt-1 min-h-11 w-full rounded-md border border-border bg-white px-3 py-2 text-charcoal";

export function PlanBuilder({ lang, d }: { lang: Locale; d: Dictionary }) {
  const id = useId();
  const b = d.plansPage.builder;
  const [property, setProperty] = useState(0);
  const [size, setSize] = useState(b.size.options.length - 1);
  const [condition, setCondition] = useState(0);
  const [frequency, setFrequency] = useState(2);
  const [extras, setExtras] = useState<number[]>([]);
  const [area, setArea] = useState("");

  const summary = useMemo(() => {
    const L = b.labels;
    const extraText = extras.length ? extras.map((i) => b.extras.options[i]).join(", ") : L.none;
    return [
      b.summaryLead,
      `${L.property}: ${b.property.options[property]}`,
      `${L.size}: ${b.size.options[size]}`,
      `${L.condition}: ${b.condition.options[condition]}`,
      `${L.frequency}: ${b.frequency.options[frequency]}`,
      `${L.extras}: ${extraText}`,
      `${L.area}: ${area.trim() || "-"}`,
    ].join("\n");
  }, [b, property, size, condition, frequency, extras, area]);

  const heavy = condition === 2 && frequency !== 0;
  const custom = frequency === b.frequency.options.length - 1;
  const wa = whatsappLink(summary);

  function toggleExtra(i: number) {
    setExtras((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));
  }

  function remember() {
    try {
      sessionStorage.setItem("gc-plan", summary);
    } catch {
      /* storage may be unavailable; the form still works without it */
    }
  }

  const select = (key: string, choice: { label: string; options: string[] }, value: number, set: (n: number) => void) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="text-sm font-semibold text-forest">{choice.label}</label>
      <select id={`${id}-${key}`} className={field} value={value} onChange={(e) => set(Number(e.target.value))}>
        {choice.options.map((o, i) => (
          <option key={o} value={i}>{o}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="grid gap-5 rounded-2xl border border-border bg-white p-6 sm:grid-cols-2">
        {select("property", b.property, property, setProperty)}
        {select("size", b.size, size, setSize)}
        {select("condition", b.condition, condition, setCondition)}
        {select("frequency", b.frequency, frequency, setFrequency)}
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-semibold text-forest">{b.extras.label}</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {b.extras.options.map((o, i) => (
              <label key={o} className="flex min-h-11 items-center gap-3 rounded-md border border-border px-3 text-charcoal">
                <input type="checkbox" checked={extras.includes(i)} onChange={() => toggleExtra(i)} className="size-4 accent-forest" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-area`} className="text-sm font-semibold text-forest">{b.area}</label>
          <input id={`${id}-area`} className={field} value={area} onChange={(e) => setArea(e.target.value)} placeholder={b.areaPlaceholder} maxLength={80} />
        </div>
      </div>

      <aside aria-live="polite" className="h-fit rounded-2xl bg-forest p-6 text-white lg:sticky lg:top-24">
        <h3 className="text-xl font-bold">{b.summaryTitle}</h3>
        <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-white/90">{summary}</pre>
        {heavy && <p className="mt-4 rounded-md bg-white/10 p-3 text-sm">{b.rescueNote}</p>}
        {custom && <p className="mt-4 rounded-md bg-white/10 p-3 text-sm">{b.customNote}</p>}
        <p className="mt-4 text-sm text-white/80">{b.priceNote}</p>
        <div className="mt-6 flex flex-col gap-3">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-lime px-6 py-3 font-semibold text-charcoal hover:brightness-95">
              {b.whatsapp}
            </a>
          )}
          <Link href={`/${lang}/quote`} onClick={remember} className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white/10">
            {b.toForm}
          </Link>
        </div>
      </aside>
    </div>
  );
}
