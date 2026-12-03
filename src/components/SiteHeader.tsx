import Link from "next/link";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { site } from "@/config/site";

export function SiteHeader({ lang, d }: { lang: Locale; d: Dictionary }) {
  const other = lang === "en" ? "ms" : "en";
  const nav = [
    { href: "#services", label: d.nav.services },
    { href: "#areas", label: d.nav.areas },
    { href: "#work", label: d.nav.work },
    { href: "#how", label: d.nav.about },
    { href: "#contact", label: d.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${lang}`} className="font-bold text-forest" aria-label={site.name}>
          <span className="block text-lg leading-tight">Malaysia Grass</span>
          <span className="block text-xs font-medium text-body">Cutting &amp; Cleaning</span>
        </Link>
        <nav aria-label={lang === "ms" ? "Navigasi utama" : "Main navigation"} className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-charcoal hover:text-forest">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href={`/${other}`}
            hrefLang={other}
            className="hidden text-sm font-medium text-body underline-offset-4 hover:underline sm:inline"
          >
            {d.langSwitch}
          </Link>
          <a
            href="#quote"
            className="inline-flex min-h-11 items-center rounded-md bg-lime px-4 py-2 text-sm font-semibold text-charcoal hover:brightness-95"
          >
            {d.nav.quote}
          </a>
        </div>
      </div>
    </header>
  );
}
