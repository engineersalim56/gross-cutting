import Link from "next/link";
import type { Locale } from "@/config/site";
import { site } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";

export function SiteFooter({ lang, d }: { lang: Locale; d: Dictionary }) {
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
                <a className="underline underline-offset-4" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                  {site.phone}
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a className="underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            )}
            <li>{d.footer.hours}</li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">{lang === "ms" ? "Kawasan servis" : "Service areas"}</p>
          <p className="mt-2 text-sm text-white/90">{site.areas.join(", ")}</p>
          <p className="mt-6 text-sm">
            <Link href={`/${lang}/privacy`} className="underline underline-offset-4">
              {d.footer.privacy}
            </Link>
          </p>
        </div>
      </div>
      <p className="border-t border-white/20 px-4 py-4 text-center text-xs text-white/80">
        © {site.name}. {d.footer.rights}
      </p>
    </footer>
  );
}
