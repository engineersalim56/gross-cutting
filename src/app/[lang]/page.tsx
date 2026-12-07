import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, isLocale, localeTag } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CtaBand } from "@/components/CtaBand";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import { Testimonials } from "@/components/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { team } from "@/config/team";
import { projects } from "@/config/projects";
import { BeforeAfterGrid } from "@/components/BeforeAfter";
import { ImageCard } from "@/components/ImageCard";
import { EquipmentSection } from "@/components/EquipmentSection";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

const serviceImages = ["09", "01", "07", "04"].map((n) => `/images/work/work-${n}.jpg`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "", d.meta.title, d.meta.description);
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const ms = lang === "ms";

  const real = (n: string): HeroSlide => {
    const src = `/images/work/work-${n}.jpg`;
    const p = projects.find((x) => x.image === src);
    return { src, alt: p?.title[lang] ?? d.work.alt, caption: p?.title[lang] ?? d.work.alt };
  };
  const slides: HeroSlide[] = [
    { src: team.equipment, position: "78% 50%", alt: ms ? "Pemangkas pagar dan mesin rumput di laman rumah yang kemas" : "A hedge trimmer and a push mower on a neatly striped home lawn", caption: ms ? "Peralatan moden untuk laman yang kemas" : "Modern equipment for a neat lawn" },
    { src: team.hedge, alt: ms ? "Dua pekerja berpakaian seragam hijau memangkas pagar dan rumput di kawasan perumahan" : "Two crew members in green uniforms trimming a hedge beside a lawn", caption: ms ? "Pemangkasan pagar dan tepi dengan mesin moden" : "Hedge and edge trimming with modern tools" },
    real("04"),
    { src: team.mower, alt: ms ? "Dua pekerja dengan mesin rumput tolak dan trimmer di laman rumah" : "Two crew members with a push mower and a string trimmer on a home lawn", caption: ms ? "Mesin rumput tolak dan trimmer untuk laman rumah" : "Push mower and trimmer for home lawns" },
    real("08"),
    real("06"),
    real("10"),
  ];

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: d.meta.description,
    url: `${site.url}/${lang}`,
    image: `${site.url}/images/team/equipment-wide.jpg`,
    address: { "@type": "PostalAddress", addressRegion: "Selangor", addressCountry: site.country },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    areaServed: [
      ...site.areas.map((area) => ({ "@type": "City", name: area })),
      { "@type": "AdministrativeArea", name: site.areaRegion },
    ],
    knowsLanguage: ["en", "ms"],
    makesOffer: d.services.items.map((item) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: item.name, description: item.body },
    })),
  };

  return (
    <>
      <JsonLd data={localBusiness} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${site.url}/#website`,
          url: `${site.url}/${lang}`,
          name: site.name,
          inLanguage: localeTag[lang],
          publisher: { "@id": `${site.url}/#business` },
        }}
      />

      <HeroCarousel
        slides={slides}
        className=""
        labels={{
          prev: ms ? "Gambar sebelumnya" : "Previous photo",
          next: ms ? "Gambar seterusnya" : "Next photo",
          go: ms ? "Ke gambar {n}" : "Go to photo {n}",
          region: ms ? "Galeri gambar utama" : "Featured photos",
          illustrative: "",
        }}
      >
        <div className="hero-copy max-w-2xl">
          <p className="fade-up s1 border-l-4 border-lime pl-3 text-sm font-semibold text-lime">{d.hero.eyebrow}</p>
          <h1 className="fade-up s2 mt-5 text-[clamp(2rem,1.3rem+2.6vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.02em] text-balance">{d.hero.title}</h1>
          <p className="fade-up s3 mt-5 max-w-xl text-base text-white/90 md:text-lg">{d.hero.body}</p>
          <div className="fade-up s4 mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn btn-primary">{d.hero.primary}</Link>
            <WhatsAppButton label={d.hero.secondary} message={d.whatsappMessage} light icon={false} />
          </div>
          <ul className="fade-up s5 mt-8 grid max-w-xl gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-sm text-white/90 sm:grid-cols-3">
            {d.hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </HeroCarousel>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-4 py-16 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12 [&>*]:min-w-0">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold text-forest-deep">{ms ? "Rakan penyelenggaraan rumput anda" : "Your grass maintenance partner"}</p>
          <h2 className="mt-3 text-3xl font-bold text-forest md:text-4xl">
            {ms ? "Rumput dan kawasan luar yang kemas, tanpa kerumitan." : "Neat grass and outdoor areas, without the hassle."}
          </h2>
          <p className="mt-4 max-w-xl text-body">
            {ms
              ? "Hantar lokasi dan beberapa gambar. Kami sahkan skop kerja, beri sebut harga, dan siapkan kerja seperti dipersetujui."
              : "Send your location and a few photos. We confirm the scope, send a quote, and complete the work as agreed."}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm text-charcoal">
            {d.hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-2">
                <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-forest-deep" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn btn-primary">
              {d.hero.primary}
            </Link>
            <Link href={`/${lang}/projects`} className="btn btn-outline">
              {ms ? "Lihat projek" : "See projects"}
            </Link>
          </div>
        </div>
        <figure className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-xl">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[24rem] lg:flex-1">
            <Image src="/images/work/work-10.jpg" alt={ms ? "Dua pekerja memotong rumput di cerun hijau dengan mesin pemotong rumput di Klang Valley" : "Two workers cutting grass on a large green slope with brush cutters in Klang Valley"} fill sizes="(min-width: 1152px) 760px, (min-width: 1024px) 66vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="border-t border-border p-4">
            <p className="text-sm font-semibold text-forest-deep">{ms ? "Kerja sebenar" : "Real jobs"}</p>
            <p className="mt-1 text-sm text-body">{d.work.body}</p>
          </figcaption>
        </figure>
      </section>

      <section className="px-4 py-6">
        <div className="relative isolate mx-auto max-w-[70rem] overflow-hidden rounded-3xl bg-charcoal text-white">
          <Image src="/images/work/work-08.jpg" alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="-z-10 object-cover opacity-45" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
          <div className="px-6 py-20 md:px-12 md:py-28">
          <p className="text-sm font-semibold text-lime">{ms ? "Hasil yang kemas" : "A tidy finish"}</p>
          <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,1.2rem+3vw,3.4rem)] font-bold leading-tight">
            {ms ? "Rumput dipotong, tepi dikemas dan kawasan dibersihkan." : "Grass cut, edged and tidied up."}
          </h2>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-forest">{d.services.title}</h2>
            <p className="mt-3 max-w-2xl text-body">{d.services.intro}</p>
          </div>
          <Link href={`/${lang}/services`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
            {ms ? "Lihat semua perkhidmatan" : "See all services"} →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {d.services.items.map((item, i) => (
            <ImageCard
              key={item.name}
              href={`/${lang}/services`}
              image={serviceImages[i % serviceImages.length]}
              alt={`${item.name}: ${projects.find((x) => x.image === serviceImages[i % serviceImages.length])?.body[lang] ?? ""}`.replace(/: $/, "")}
              title={item.name}
              body={item.body}
              cta={ms ? "Lihat butiran" : "See details"}
            />
          ))}
        </div>
      </section>

      <EquipmentSection lang={lang} />

      <section className="px-4 py-6">
        <div className="mx-auto max-w-[70rem] rounded-3xl bg-forest px-6 py-12 text-white md:px-12">
          <h2 className="text-3xl font-bold">{d.recurring.title}</h2>
          <p className="mt-4 max-w-2xl text-white/90">{d.recurring.body}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {d.recurring.bullets.map((b) => (
              <li key={b} className="rounded-md border border-white/25 p-4">{b}</li>
            ))}
          </ul>
          <Link href={`/${lang}/plans`} className="btn btn-primary mt-8">
            {d.navMore.plans} →
          </Link>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="text-3xl font-bold text-forest">{d.how.title}</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {d.how.steps.map((step, i) => (
            <li key={step.title} className="rounded-lg border border-border bg-white p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-semibold text-charcoal">{step.title}</h3>
              <p className="mt-2 text-sm text-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-forest">{ms ? "Sebelum dan selepas" : "Before and after"}</h2>
            <p className="mt-3 max-w-2xl text-body">
              {ms ? "Kerja sebenar daripada pasukan kami, ditunjukkan seperti yang diambil." : "Real jobs from our team, shown as taken."}
            </p>
          </div>
          <Link href={`/${lang}/projects`} className="btn btn-outline shrink-0">
            {ms ? "Lihat semua kerja" : "See all work"} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-8">
          <BeforeAfterGrid lang={lang} />
        </div>
      </section>

      <section className="px-4 py-6">
        <div className="mx-auto max-w-[70rem] rounded-3xl bg-sage px-6 py-12 md:px-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-forest">{d.work.title}</h2>
              <p className="mt-3 max-w-2xl text-body">{d.work.body}</p>
            </div>
            <Link href={`/${lang}/projects`} className="btn btn-outline shrink-0 bg-white">
              {ms ? "Semua projek" : "All projects"} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <ImageCard
                key={p.image}
                href={`/${lang}/projects`}
                image={p.image}
                alt={p.body[lang]}
                title={p.title[lang]}
                body={p.body[lang]}
                cta={ms ? "Lihat projek" : "View projects"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-forest">{d.areas.title}</h2>
            <p className="mt-3 text-body">{d.areas.body}</p>
          </div>
          <Link href={`/${lang}/service-areas`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
            {ms ? "Lihat kawasan servis" : "See service areas"} →
          </Link>
        </div>
        <ul className="mt-6 flex flex-wrap gap-3">
          {site.areas.map((area) => (
            <li key={area} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium">{area}</li>
          ))}
        </ul>
      </section>

      <Testimonials lang={lang} />

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <FaqSection
            items={d.faq.items}
            lang={lang}
            limit={5}
            eyebrow={ms ? "Soalan lazim" : "Frequently asked questions"}
            title={ms ? "Jawapan untuk soalan anda." : "Find answers to your questions."}
            intro={ms ? "Tidak jumpa jawapan? Mesej kami di WhatsApp dan kami akan bantu." : "Cannot find your answer? Message us on WhatsApp and we will help."}
            moreLabel={ms ? "Semua soalan lazim" : "All questions"}
          />
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
