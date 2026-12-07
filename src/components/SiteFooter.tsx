import Link from "next/link";
import type { Locale } from "@/config/site";
import { site, whatsappLink } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { LogoMark } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter({ lang, d }: { lang: Locale; d: Dictionary }) {
  const ms = lang === "ms";
  const quick = [
    { href: `/${lang}`, label: ms ? "Laman utama" : "Home" },
    { href: `/${lang}/about`, label: d.nav.about },
    { href: `/${lang}/services`, label: d.nav.services },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    { href: `/${lang}/projects`, label: d.nav.work },
  ];
  const more = [
    { href: `/${lang}/service-areas`, label: d.nav.areas },
    { href: `/${lang}/faq`, label: d.navExtra.faq },
    { href: `/${lang}/quote`, label: d.nav.quote },
    { href: `/${lang}/contact`, label: d.nav.contact },
    { href: `/${lang}/privacy`, label: d.footer.privacy },
  ];
  const wa = whatsappLink(d.whatsappMessage);
  const head = "text-sm font-semibold text-white";
  const link = "text-sm text-white/75 transition hover:text-lime";

  return (
    <footer id="contact" className="mt-16 bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr]">
        <div>
          <Link href={`/${lang}`} className="flex items-center gap-3" aria-label={site.name}>
            <LogoMark className="size-11" />
            <span>
              <span className="block font-bold leading-tight">Malaysia Grass</span>
              <span className="block text-xs text-white/65">Cutting &amp; Cleaning</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/75">{d.footer.tagline}</p>
        </div>

        <nav aria-label={ms ? "Pautan pantas" : "Quick links"}>
          <p className={head}>{ms ? "Pautan pantas" : "Quick links"}</p>
          <ul className="mt-4 space-y-2.5">
            {quick.map((l) => (
              <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label={ms ? "Maklumat" : "Information"}>
          <p className={head}>{ms ? "Maklumat" : "Information"}</p>
          <ul className="mt-4 space-y-2.5">
            {more.map((l) => (
              <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>{d.footer.contact}</p>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <ul className="space-y-3 text-sm text-white/85">
              {site.phone && (
                <li><a className="hover:text-lime" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              )}
              {site.email && (
                <li><a className="hover:text-lime" href={`mailto:${site.email}`}>{site.email}</a></li>
              )}
              <li>{site.areas.join(", ")}</li>
              <li className="text-white/65">{d.footer.hours}</li>
            </ul>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full">
                <WhatsAppIcon className="size-5" />
                {d.whatsappCta}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 pb-24 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
          <p>© {site.name}. {d.footer.rights}</p>
          <Link href={`/${lang}/privacy`} className="hover:text-lime">{d.footer.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
