import Link from "next/link";
import type { Locale } from "@/config/site";

export function PageHeader({
  lang,
  title,
  intro,
  crumb,
}: {
  lang: Locale;
  title: string;
  intro: string;
  crumb: string;
}) {
  return (
    <section className="border-b border-border bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-body">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={`/${lang}`} className="underline underline-offset-4 hover:text-forest">
                {lang === "ms" ? "Laman utama" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-charcoal">{crumb}</li>
          </ol>
        </nav>
        <h1 className="mt-4 text-[clamp(2rem,1.5rem+2.5vw,3.25rem)] font-bold leading-tight text-forest">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{intro}</p>
      </div>
    </section>
  );
}
