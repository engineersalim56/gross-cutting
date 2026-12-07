import Link from "next/link";
import type { Locale } from "@/config/site";
import { site } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";

export function SiteFooter({ lang, d }: { lang: Locale; d: Dictionary }) {
  const links = [
    { href: `/${lang}/about`, label: d.nav.about },
    { href: `/${lang}/services`, label: d.nav.services },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    { href: `/${lang}/contact`, label: d.nav.contact },
    { href: `/${lang}/projects`, label: d.nav.work },
    { href: `/${lang}/service-areas`, label: d.nav.areas },
    { href: `/${lang}/faq`, label: d.navExtra.faq },
    { href: `/${lang}/quote`, label: d.nav.quote },
    { href: `/${lang}/privacy`, label: d.footer.privacy },
  ];
  return (
    <footer id="contact" className="bg-forest text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{site.name}</p>
          <p className="mt-2 text-sm text-white/85">{d.footer.tagline}</p>
        </div>
        <div>
          <p className="font-semibold">{d.footer.contact}</p>
          <ul className="mt-2 space-y-1 text-sm text-white/90">
            {site.phone && (
              <li>
                <a className="underline underline-offset-4" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
            )}
            {site.email && (
              <li>
                <a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            <li>{d.footer.hours}</li>
          </ul>
        </div>
        <nav aria-label={lang === "ms" ? "Pautan laman" : "Site links"}>
          <p className="font-semibold">{lang === "ms" ? "Laman" : "Pages"}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline underline-offset-4">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-white/20 px-4 py-4 text-center text-xs text-white/80">
        © {site.name}. {d.footer.rights}
      </p>
    </footer>
  );
}
