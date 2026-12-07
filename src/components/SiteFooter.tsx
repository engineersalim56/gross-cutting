import Link from "next/link";
import type { Locale } from "@/config/site";
import { site, whatsappLink } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { Logo } from "./LogoMark";
import { WhatsAppIcon } from "./WhatsAppIcon";

const icon = "size-5 shrink-0 text-lime";
const svgProps = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function SiteFooter({ lang, d }: { lang: Locale; d: Dictionary }) {
  const ms = lang === "ms";
  const quick = [
    { href: `/${lang}`, label: ms ? "Laman utama" : "Home" },
    { href: `/${lang}/services`, label: d.nav.services },
    { href: `/${lang}/projects`, label: d.nav.work },
    { href: `/${lang}/plans`, label: d.navMore.plans },
    { href: `/${lang}/service-areas`, label: d.nav.areas },
    { href: `/${lang}/faq`, label: d.navExtra.faq },
    { href: `/${lang}/about`, label: d.nav.about },
    { href: `/${lang}/contact`, label: d.nav.contact },
  ];
  const wa = whatsappLink(d.whatsappMessage);
  const head = "text-base font-semibold text-white";
  const link = "text-white/75 transition hover:text-lime";

  return (
    <footer id="contact" className="relative isolate mt-16 overflow-hidden bg-charcoal text-white">
      {/* decorative grass-blade watermark */}
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-16 top-0 -z-10 h-[34rem] w-[34rem] text-white/[0.04]" fill="currentColor">
        <path d="M200 400C170 270 180 120 250 0 280 120 270 280 200 400Z" />
        <path d="M120 400C90 320 90 230 130 150 160 230 160 320 120 400Z" />
        <path d="M290 400C300 320 330 250 390 200 395 280 360 350 290 400Z" />
      </svg>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_100%_0%,rgba(47,96,74,0.55),transparent_70%)]" />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.1fr_1fr]">
        <div>
          <Link href={`/${lang}`} aria-label={site.name}><Logo tone="light" size="size-14" /></Link>
          <p className="mt-5 max-w-xs text-white/80">{d.footer.tagline}</p>
          <p className="mt-4 max-w-xs text-sm text-white/65">{site.areas.join(" · ")}</p>
        </div>

        <nav aria-label={ms ? "Pautan pantas" : "Quick links"}>
          <p className={head}>{ms ? "Pautan pantas" : "Quick links"}</p>
          <ul className="mt-5 space-y-3">
            {quick.map((l) => (
              <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className={head}>{d.footer.contact}</p>
          <ul className="mt-5 space-y-4 text-white/85">
            <li className="flex gap-3">
              <svg {...svgProps} className={icon}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              <span>{site.areas.join(", ")}, {site.areaRegion}</span>
            </li>
            {site.phone && (
              <li className="flex gap-3">
                <svg {...svgProps} className={icon}><path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
                <a className="hover:text-lime" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
            )}
            {site.email && (
              <li className="flex gap-3">
                <svg {...svgProps} className={icon}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
                <a className="hover:text-lime" href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            )}
            {wa && (
              <li className="flex gap-3">
                <WhatsAppIcon className={icon} />
                <a className="hover:text-lime" href={wa} target="_blank" rel="noopener noreferrer">{d.whatsappCta}</a>
              </li>
            )}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <p className="flex items-center gap-2 font-semibold">
            <svg {...svgProps} className={icon}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            {ms ? "Waktu perniagaan" : "Business hours"}
          </p>
          <p className="mt-4 text-sm text-white/80">{d.footer.hours}</p>
          <div className="mt-5 border-t border-white/10 pt-5">
            <Link href={`/${lang}/quote`} className="btn btn-primary w-full">{d.nav.quote}</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 pb-24 text-sm text-white/65 sm:pb-5">
          <p>© {site.name}. {d.footer.rights}</p>
          <div className="flex items-center gap-5">
            <Link href={`/${lang}/privacy`} className="hover:text-lime">{d.footer.privacy}</Link>
            <a href="#" aria-label={ms ? "Kembali ke atas" : "Back to top"} className="hidden size-11 items-center justify-center rounded-lg bg-lime text-charcoal transition hover:-translate-y-0.5 sm:flex">
              <svg {...svgProps} className="size-5"><path d="M6 15l6-6 6 6" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
