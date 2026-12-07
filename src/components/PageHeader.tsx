import Image from "next/image";
import Link from "next/link";
import { site, type Locale } from "@/config/site";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Tilt3D } from "./Tilt3D";

const pageImages: Record<string, string> = {
  "/about": "/images/team/crew-hedge.jpg",
  "/services": "/images/team/crew-hedge-close.jpg",
  "/plans": "work-04",
  "/contact": "/images/team/crew-phone.jpg",
  "/quote": "/images/team/crew-phone.jpg",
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
  const mapped = pageImages[path ?? ""] ?? "work-04";
  const src = image ?? (mapped.startsWith("/") ? mapped : `/images/work/${mapped}.jpg`);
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
        <h1 className="text-[clamp(2rem,1.5rem+2.5vw,3.25rem)] font-bold leading-tight text-forest">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{intro}</p>
        </div>
        <Tilt3D className="h-44 sm:h-56 lg:h-60">
          <div data-depth style={{ ["--z" as string]: "70px" }} className="hero-rise absolute inset-y-0 right-0 w-full lg:w-[78%]">
            <div className="relative h-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_30px_60px_-20px_rgba(31,69,57,0.55)]">
              <Image src={src} alt="" fill priority sizes="360px" quality={85} className="object-cover" />
              <span className="photo-shine" />
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
