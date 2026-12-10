import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { site } from "@/config/site";
import { servicePages } from "@/config/service-pages";
import { HeaderBar } from "./HeaderBar";

export function SiteHeader({ lang, d }: { lang: Locale; d: Dictionary }) {
  const items = [
    { href: `/${lang}/about`, label: d.nav.about },
    {
      href: `/${lang}/services`,
      label: d.nav.services,
      children: servicePages.map((p) => ({ href: `/${lang}/services/${p.slug}`, label: d.services.items[p.index].name })),
    },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    { href: `/${lang}/projects`, label: d.nav.work },
    { href: `/${lang}/service-areas`, label: d.nav.areas },
    { href: `/${lang}/contact`, label: d.nav.contact },
  ];
  return (
    <HeaderBar
      lang={lang}
      other={lang === "en" ? "ms" : "en"}
      items={items}
      quote={d.nav.quote}
      quoteShort={d.hero.primary}
      quoteHref={`/${lang}/quote`}
      langLabel={d.langSwitch}
      menuLabel={d.menu}
      closeLabel={lang === "ms" ? "Tutup menu" : "Close menu"}
      name={site.name}
    />
  );
}
