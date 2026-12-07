import Link from "next/link";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { site } from "@/config/site";

export function SiteHeader({ lang, d }: { lang: Locale; d: Dictionary }) {
  const other = lang === "en" ? "ms" : "en";
  const nav = [
    { href: `/${lang}/about`, label: d.nav.about },
    { href: `/${lang}/services`, label: d.nav.services },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    { href: `/${lang}/projects`, label: d.nav.work },
    { href: `/${lang}/service-areas`, label: d.nav.areas },
    { href: `/${lang}/contact`, label: d.nav.contact },
  ];
  return (
    <header className="sticky top-3 z-40 mx-3 mt-3 rounded-2xl border border-border bg-cream/90 shadow-[0_8px_30px_-12px_rgba(23,77,60,0.35)] backdrop-blur md:mx-auto md:max-w-6xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href={`/${lang}`} className="font-bold text-forest" aria-label={site.name}>
          <span className="block text-lg leading-tight">Malaysia Grass</span>
          <span className="block text-xs font-medium text-body">Cutting &amp; Cleaning</span>
        </Link>

        <nav aria-label={lang === "ms" ? "Navigasi utama" : "Main navigation"} className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-charcoal hover:text-forest">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link href={`/${other}`} hrefLang={other} className="hidden text-sm font-medium text-body underline-offset-4 hover:underline md:inline">
            {d.langSwitch}
          </Link>
          <Link href={`/${lang}/quote`} className="inline-flex min-h-11 items-center rounded-md bg-lime px-4 py-2 text-sm font-semibold text-charcoal hover:brightness-95">
            {d.nav.quote}
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-md border border-border bg-white px-3 text-sm font-semibold text-forest">
              {d.menu}
            </summary>
            <nav aria-label={lang === "ms" ? "Menu mudah alih" : "Mobile menu"} className="absolute right-0 z-50 mt-2 w-64 rounded-md border border-border bg-white p-2 shadow-sm">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="flex min-h-11 items-center rounded-md px-3 text-charcoal hover:bg-sage">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={`/${other}`} hrefLang={other} className="flex min-h-11 items-center rounded-md px-3 text-body hover:bg-sage">
                    {d.langSwitch}
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
