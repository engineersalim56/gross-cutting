import Image from "next/image";
import { site, type Locale } from "@/config/site";
import { breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Tilt3D } from "./Tilt3D";
import { ImageCarousel, type Slide } from "./ImageCarousel";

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
  imageAlt,
  imageBadge,
  slides,
  banner,
}: {
  lang: Locale;
  title: string;
  intro: string;
  crumb: string;
  path?: string;
  image?: string;
  /** Alt text for the header photo. Empty (decorative) when omitted. */
  imageAlt?: string;
  /** Small label over the photo, e.g. "Example image". */
  imageBadge?: string;
  /** Two or more photos shown as a slideshow in place of `image`. */
  slides?: Slide[];
  /** Full-width photo banner with the text laid over it. */
  banner?: string;
}) {
  const mapped = pageImages[path ?? ""] ?? "work-04";
  const src = image ?? (mapped.startsWith("/") ? mapped : `/images/work/${mapped}.jpg`);
  if (banner) {
    return (
      <section className="relative isolate overflow-hidden bg-forest text-white">
        {path && (
          <JsonLd
            data={breadcrumbLd([
              { name: lang === "ms" ? "Laman utama" : "Home", url: `${site.url}/${lang}` },
              { name: crumb, url: `${site.url}/${lang}${path}` },
            ])}
          />
        )}
        <Image src={banner} alt="" fill priority quality={85} sizes="100vw" className="hero-zoom -z-20 object-cover object-[75%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/90 via-forest/55 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-forest/40 to-transparent" />
        <div className="mx-auto flex min-h-[22rem] max-w-6xl flex-col justify-center px-4 py-16 md:min-h-[26rem]">
          <div className="max-w-xl">
            <h1 className="fade-up s1 text-[clamp(2rem,1.5rem+2.5vw,3.5rem)] font-bold leading-tight">{title}</h1>
            <p className="fade-up s2 mt-4 text-lg text-white/90">{intro}</p>
          </div>
        </div>
      </section>
    );
  }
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
      <div className="mx-auto grid max-w-[120rem] items-center gap-8 px-5 py-12 md:px-20 md:py-16 lg:grid-cols-2 lg:gap-12">
        <div>
        <h1 className="text-[clamp(2rem,1.5rem+2.5vw,3.25rem)] font-bold leading-tight text-forest">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-body">{intro}</p>
        </div>
        <Tilt3D className="h-56 sm:h-72 lg:h-[26rem]">
          <div data-depth style={{ ["--z" as string]: "70px" }} className="hero-rise absolute inset-0 w-full">
            <div className="relative h-full overflow-hidden rounded-3xl border-4 border-white shadow-[0_30px_60px_-20px_rgba(31,69,57,0.55)]">
              {slides && slides.length > 1 ? (
                <ImageCarousel slides={slides} label={title} prev={lang === "ms" ? "Gambar sebelumnya" : "Previous photo"} next={lang === "ms" ? "Gambar seterusnya" : "Next photo"} goTo={lang === "ms" ? "Pergi ke gambar" : "Go to photo"} />
              ) : (
                <>
                  <Image src={src} alt={imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 50vw, 100vw" quality={88} className="hero-zoom object-cover" />
                  <span className="photo-shine" />
                </>
              )}
              {!(slides && slides.length > 1) && imageBadge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">{imageBadge}</span>}
            </div>
          </div>
        </Tilt3D>
      </div>
    </section>
  );
}
