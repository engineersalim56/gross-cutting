import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CtaBand } from "@/components/CtaBand";
import { ScrollHero } from "@/components/ScrollHero";
import { ImageCard } from "@/components/ImageCard";
import { Tilt3D } from "@/components/Tilt3D";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

const heroImages = ["04", "06", "08"].map((n) => `/images/work/work-${n}.jpg`);
const serviceImages = ["09", "01", "07", "04"].map((n) => `/images/work/work-${n}.jpg`);
const workImages = Array.from({ length: 4 }, (_, i) => `/images/work/work-${String(i + 1).padStart(2, "0")}.jpg`);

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

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: `${site.url}/${lang}`,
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

      <ScrollHero className="relative isolate overflow-hidden bg-forest text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_30%,rgba(163,214,92,0.28),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(36,107,75,0.9),transparent_70%)]" />
        <div aria-hidden="true" data-speed="0.1" className="absolute -right-24 top-10 -z-10 size-[34rem] rounded-full border border-lime/20" />
        <div aria-hidden="true" data-speed="0.18" className="absolute -right-4 top-32 -z-10 size-[22rem] rounded-full border border-lime/30" />
        <div className="grain relative mx-auto grid min-h-[92svh] max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="hero-copy relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-lime">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
              {d.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,1.2rem+5vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-balance">{d.hero.title}</h1>
            <p className="mt-6 max-w-lg text-lg text-white/85">{d.hero.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/${lang}/quote`} className="inline-flex min-h-12 items-center justify-center rounded-full bg-lime px-7 py-3 font-semibold text-charcoal shadow-[0_8px_30px_rgba(163,214,92,0.35)] transition hover:-translate-y-0.5 hover:brightness-95">
                {d.hero.primary}
              </Link>
              <WhatsAppButton label={d.hero.secondary} message={d.whatsappMessage} className="rounded-full border-white text-white hover:bg-white/10" />
            </div>
            <ul className="mt-10 grid gap-2 text-sm text-white/90 sm:grid-cols-3">
              {d.hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <Tilt3D className="relative mx-auto h-[26rem] w-full max-w-md sm:h-[32rem] lg:h-[36rem] lg:max-w-none">
            <div data-speed="0.25" className="absolute right-0 top-0 w-[68%]">
              <div data-depth style={{ ["--z" as string]: "60px" }} className="hero-rise float-y">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white/90 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
                  <Image src={heroImages[0]} alt={d.work.alt} fill priority quality={90} sizes="(min-width: 1024px) 340px, 60vw" className="object-cover" />
                  <span className="photo-shine" />
                </div>
              </div>
            </div>
            <div data-speed="0.5" className="absolute bottom-0 left-0 w-[52%]">
              <div data-depth style={{ ["--z" as string]: "120px", ["--depth-x" as string]: "26px" }} className="hero-rise d1">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-white/90 shadow-[0_50px_90px_-20px_rgba(0,0,0,0.7)]">
                  <Image src={heroImages[1]} alt={d.work.alt} fill quality={90} sizes="(min-width: 1024px) 260px, 45vw" className="object-cover" />
                  <span className="photo-shine" />
                </div>
              </div>
            </div>
            <div data-speed="0.8" className="absolute bottom-10 right-2 hidden w-[40%] sm:block">
              <div data-depth style={{ ["--z" as string]: "170px", ["--depth-x" as string]: "34px" }} className="hero-rise d2 float-y">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white/90 shadow-[0_50px_90px_-20px_rgba(0,0,0,0.7)]">
                  <Image src={heroImages[2]} alt={d.work.alt} fill quality={90} sizes="200px" className="object-cover" />
                  <span className="photo-shine" />
                </div>
              </div>
            </div>
            <div data-speed="1.1" className="absolute left-2 top-6">
              <div data-depth style={{ ["--z" as string]: "200px", ["--depth-x" as string]: "40px" }} className="rounded-full bg-lime px-4 py-2 text-sm font-bold text-charcoal shadow-lg">
                {site.areaRegion.split(",")[0]}
              </div>
            </div>
          </Tilt3D>
        </div>
      </ScrollHero>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-forest-deep">{ms ? "Rakan penyelenggaraan rumput anda" : "Your grass maintenance partner"}</p>
          <h2 className="mt-3 text-3xl font-bold text-forest md:text-4xl">
            {ms ? "Rumput dan kawasan luar yang kemas, tanpa kerumitan." : "Neat grass and outdoor areas, without the hassle."}
          </h2>
          <p className="mt-4 max-w-xl text-body">
            {ms
              ? "Hantar lokasi dan beberapa gambar. Kami sahkan skop kerja, beri sebut harga, dan siapkan kerja seperti dipersetujui."
              : "Send your location and a few photos. We confirm the scope, send a quote, and complete the work as agreed."}
          </p>
          <ul className="mt-6 grid gap-3 text-sm text-charcoal sm:grid-cols-3">
            {d.hero.points.map((point) => (
              <li key={point} className="flex items-start gap-2 rounded-xl border border-border bg-white p-3">
                <span aria-hidden="true" className="mt-1 size-2 shrink-0 rounded-full bg-forest-deep" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-forest-deep">
              {d.hero.primary}
            </Link>
            <Link href={`/${lang}/projects`} className="inline-flex min-h-12 items-center rounded-full border border-forest px-6 py-3 font-semibold text-forest transition hover:bg-sage">
              {ms ? "Lihat projek" : "See projects"}
            </Link>
          </div>
        </div>
        <div className="relative pb-16 pr-6 lg:pb-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-xl">
            <Image src="/images/work/work-10.jpg" alt={d.work.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-[70%] rounded-xl border border-border bg-white p-4 shadow-lg">
            <p className="text-sm font-semibold text-forest-deep">{ms ? "Kerja sebenar" : "Real jobs"}</p>
            <p className="mt-1 text-sm text-body">{d.work.body}</p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <Image src="/images/work/work-08.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-32">
          <p className="text-sm font-semibold text-lime">{ms ? "Hasil yang kemas" : "A tidy finish"}</p>
          <p className="mt-3 max-w-2xl font-display text-[clamp(1.9rem,1.2rem+3vw,3.4rem)] font-bold leading-tight">
            {ms ? "Dipotong, dikemas tepi dan dibersihkan." : "Cut, edged and tidied up."}
          </p>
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
              alt={d.work.alt}
              title={item.name}
              body={item.body}
              cta={ms ? "Lihat butiran" : "See details"}
            />
          ))}
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold">{d.recurring.title}</h2>
          <p className="mt-4 max-w-2xl text-white/90">{d.recurring.body}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {d.recurring.bullets.map((b) => (
              <li key={b} className="rounded-md border border-white/25 p-4">{b}</li>
            ))}
          </ul>
          <Link href={`/${lang}/plans`} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-lime px-6 py-3 font-semibold text-charcoal hover:brightness-95">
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

      <section className="bg-sage">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-forest">{d.work.title}</h2>
              <p className="mt-3 max-w-2xl text-body">{d.work.body}</p>
            </div>
            <Link href={`/${lang}/projects`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
              {ms ? "Lihat semua hasil kerja" : "See all our work"} →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {workImages.map((src) => (
              <Link key={src} href={`/${lang}/projects`} className="group relative block aspect-[4/3] overflow-hidden rounded-xl border border-border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none">
                <Image src={src} alt={d.work.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
              </Link>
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

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-bold text-forest">{d.faq.title}</h2>
            <Link href={`/${lang}/faq`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
              {ms ? "Semua soalan lazim" : "All questions"} →
            </Link>
          </div>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {d.faq.items.slice(0, 4).map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold text-charcoal">
                  {item.q}
                  <span aria-hidden="true" className="ml-4 text-forest transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
