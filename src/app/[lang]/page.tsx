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
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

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
        <div data-plane className="absolute inset-0 -z-20" data-speed="0.12">
          <Image src={workImages[3]} alt="" fill priority sizes="100vw" className="scale-110 object-cover opacity-60 blur-[2px]" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/80 to-forest/10" aria-hidden="true" />
        <div data-plane className="absolute inset-y-0 right-0 -z-10 w-full md:w-[58%]" data-speed="0.3">
          <div className="relative h-full w-full">
            <Image src={workImages[0]} alt={d.work.alt} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-[60%_50%]" />
          </div>
        </div>
        <div className="grain relative mx-auto flex min-h-[88svh] max-w-6xl items-center px-4 py-20 md:py-28">
          <div data-plane className="hero-copy max-w-xl" data-speed="0.5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-lime">{d.hero.eyebrow}</p>
            <h1 className="mt-4 text-[clamp(2.5rem,1.4rem+4.2vw,5rem)] font-bold leading-[1.02] tracking-[-0.02em]">{d.hero.title}</h1>
            <p className="mt-6 max-w-lg text-lg text-white/90">{d.hero.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={`/${lang}/quote`} className="inline-flex min-h-12 items-center justify-center rounded-md bg-lime px-6 py-3 font-semibold text-charcoal hover:brightness-95">
                {d.hero.primary}
              </Link>
              <WhatsAppButton label={d.hero.secondary} message={d.whatsappMessage} className="border-white text-white hover:bg-white/10" />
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
        </div>
      </ScrollHero>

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
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {d.services.items.map((item) => (
            <article key={item.name} className="rounded-lg border border-border bg-white p-6">
              <h3 className="text-xl font-semibold text-forest">{item.name}</h3>
              <p className="mt-3 text-body">{item.body}</p>
            </article>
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
            <Link href={`/${lang}/our-work`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
              {ms ? "Lihat semua hasil kerja" : "See all our work"} →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {workImages.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-white">
                <Image src={src} alt={d.work.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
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
