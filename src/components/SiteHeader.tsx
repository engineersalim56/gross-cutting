import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { site, phoneHref } from "@/config/site";
import { servicePages } from "@/config/service-pages";
import { areaPages } from "@/config/area-pages";
import { projectCategories } from "@/config/project-categories";
import { HeaderBar } from "./HeaderBar";

export function SiteHeader({ lang, d }: { lang: Locale; d: Dictionary }) {
  const items = [
    { href: `/${lang}/about`, label: d.nav.about },
    {
      href: `/${lang}/services`,
      label: d.nav.services,
      allLabel: lang === "ms" ? "Semua perkhidmatan" : "All services",
      children: servicePages.map((p) => ({ href: `/${lang}/services/${p.slug}`, label: d.services.items[p.index].name })),
    },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    {
      href: `/${lang}/projects`,
      label: d.nav.work,
      allLabel: lang === "ms" ? "Semua projek" : "All projects",
      children: projectCategories.map((c) => ({ href: `/${lang}/projects/${c.slug}`, label: c[lang].title })),
    },
    {
      href: `/${lang}/service-areas`,
      label: d.nav.areas,
      allLabel: lang === "ms" ? "Semua kawasan" : "All areas",
      children: areaPages.map((a) => ({ href: `/${lang}/service-areas/${a.slug}`, label: a.name })),
    },
    { href: `/${lang}/blog`, label: "Blog" },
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
      phone={site.phone}
      phoneHref={phoneHref()}
      whatsapp={site.whatsapp}
      callLabel={lang === "ms" ? "Hubungi" : "Call us"}
      waLabel={lang === "ms" ? "WhatsApp kami" : "Chat on WhatsApp"}
    />
  );
}
