import Image from "next/image";
import Link from "next/link";
import { site, type Locale } from "@/config/site";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Tilt3D } from "./Tilt3D";

const pageImages: Record<string, string> = {
  "/about": "work-07",
  "/services": "work-09",
  "/plans": "work-04",
  "/contact": "work-01",
  "/quote": "work-08",
  "/service-areas": "work-10",
  "/faq": "work-05",
  "/privacy": "work-06",
  "/projects": "work-10",
};

export function PageHeader({
  lang,
  title,
  intro,
  crumb,
  path,
  image,
}: {
  lang: Locale;
  title: string;
  intro: string;
  crumb: string;
  path?: string;
  image?: string;
}) {
  const src = image ?? `/images/work/${pageImages[path ?? ""] ?? "work-04"}.jpg`;
  return (
    <section className="overflow-hidden border-b border-border bg-sage">
      {path && (
        <JsonLd
          data={breadcrumbLd([
            { name: lang === "ms" ? "Laman utama" : "Home", url: `${site.url}/${lang}` },
            { name: crumb, url: `${site.url}/${lang}${path}` },
          ])}
        />
      )}
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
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
        <Tilt3D className="h-44 sm:h-56 lg:h-60">
          <div data-depth style={{ ["--z" as string]: "70px" }} className="hero-rise absolute inset-y-0 right-0 w-full lg:w-[78%]">
            <div className="relative h-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_30px_60px_-20px_rgba(23,77,60,0.55)]">
              <Image src={src} alt="" fill priority sizes="360px" quality={85} className="object-cover" />
              <span className="photo-shine" />
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
