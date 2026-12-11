import Link from "next/link";
import type { Locale } from "@/config/site";
import { ServiceIcon } from "./ServiceIcon";

export type RelatedItem = { slug: string; name: string; body: string };

// "Related services" block: label, heading, short intro, a link to all services, one card per service
// (icon, name, description, "Learn more") and a row of links to related job pages. Cards share the row
// equally whatever their number, so there are no empty slots. The "Learn more" link covers the whole card.
export function RelatedServices({
  lang,
  title,
  intro,
  items,
  chips = [],
  allProjectsLabel,
  allProjectsHref,
}: {
  lang: Locale;
  title: string;
  intro: string;
  items: RelatedItem[];
  chips?: { href: string; label: string }[];
  allProjectsLabel?: string;
  allProjectsHref?: string;
}) {
  const ms = lang === "ms";
  return (
    <section className="mx-auto max-w-[120rem] px-5 py-12 md:px-20" aria-labelledby="related-title">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-forest-deep/80">{ms ? "Lihat kerja kami" : "Explore our work"}</p>
      <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="related-title" className="text-3xl font-bold text-forest md:text-4xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-body">{intro}</p>
        </div>
        <Link href={`/${lang}/services`} className="inline-flex min-h-11 shrink-0 items-center font-semibold text-charcoal underline-offset-4 hover:underline">
          {ms ? "Semua perkhidmatan" : "View all services"} →
        </Link>
      </div>

      <ul className="mt-8 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr))]">
        {items.map((it) => (
          <li key={it.slug} className="group relative flex flex-col rounded-2xl border border-border bg-white p-6 shadow-[0_1px_2px_rgba(31,69,57,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(31,69,57,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
            <span className="flex size-14 items-center justify-center rounded-full bg-sage text-forest">
              <ServiceIcon slug={it.slug} />
            </span>
            <h3 className="mt-5 text-xl font-semibold text-charcoal">{it.name}</h3>
            <p className="mt-2 flex-1 text-body">{it.body}</p>
            <Link href={`/${lang}/services/${it.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-1 font-semibold text-forest after:absolute after:inset-0 after:content-['']">
              {ms ? "Ketahui lebih lanjut" : "Learn more"}
              <span aria-hidden="true" className="transition group-hover:translate-x-1 motion-reduce:transition-none">→</span>
            </Link>
          </li>
        ))}
      </ul>

      {(allProjectsHref || chips.length > 0) && (
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          {allProjectsHref && (
            <Link href={allProjectsHref} className="mr-2 inline-flex min-h-11 items-center font-semibold text-charcoal underline-offset-4 hover:underline">
              {allProjectsLabel} →
            </Link>
          )}
          {chips.map((c) => (
            <Link key={c.href} href={c.href} className="inline-flex min-h-11 items-center rounded-full bg-sage px-4 text-sm font-medium text-forest hover:bg-sage/70">
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
