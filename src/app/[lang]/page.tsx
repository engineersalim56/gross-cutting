import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site, isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ lang: string }> };

const workImages = Array.from({ length: 10 }, (_, i) => `/images/work/work-${String(i + 1).padStart(2, "0")}.jpg`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", ms: "/ms", "x-default": "/en" },
    },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      url: `/${lang}`,
      siteName: site.name,
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      type: "website",
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const waMessage = d.whatsappMessage;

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
    priceRange: "$$",
    knowsLanguage: ["en", "ms"],
    makesOffer: d.services.items.map((item) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: item.name, description: item.body },
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };


  return (
    <>
      <JsonLd data={localBusiness} />
      <JsonLd data={faq} />

      {/* Hero */}
      <section className="bg-sage">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-forest-deep">{d.hero.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-forest md:text-5xl">{d.hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-body">{d.hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex min-h-12 items-center justify-center rounded-md bg-lime px-6 py-3 font-semibold text-charcoal hover:brightness-95">
                {d.hero.primary}
              </a>
              <WhatsAppButton label={d.hero.secondary} message={waMessage} />
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-charcoal sm:grid-cols-3">
              {d.hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full bg-forest-deep" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-border">
            <Image src={workImages[0]} alt={d.work.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-forest">{d.services.title}</h2>
        <p className="mt-3 max-w-2xl text-body">{d.services.intro}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {d.services.items.map((item) => (
            <article key={item.name} className="flex flex-col rounded-lg border border-border bg-white p-6">
              <h3 className="text-xl font-semibold text-forest">{item.name}</h3>
              <p className="mt-3 text-body">{item.body}</p>
              <dl className="mt-5 space-y-3 text-sm">
                <div>
                  <dt className="font-semibold text-charcoal">{lang === "ms" ? "Sesuai untuk" : "Suitable for"}</dt>
                  <dd className="text-body">{item.suitable}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-charcoal">{lang === "ms" ? "Pengecualian" : "Exclusions"}</dt>
                  <dd className="text-body">{item.excludes}</dd>
                </div>
              </dl>
              <a href="#quote" className="mt-6 inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
                {d.nav.quote} →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Recurring */}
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

      {/* How it works */}
      <section id="how" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16">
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

      {/* Work gallery */}
      <section id="work" className="scroll-mt-20 bg-sage">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-bold text-forest">{d.work.title}</h2>
          <p className="mt-3 max-w-2xl text-body">{d.work.body}</p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {workImages.map((src) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-white">
                <Image src={src} alt={d.work.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service areas */}
      <section id="areas" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold text-forest">{d.areas.title}</h2>
        <p className="mt-3 text-body">{d.areas.body}</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {site.areas.map((area) => (
            <li key={area} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium">{area}</li>
          ))}
        </ul>
        <p className="mt-6 text-body">{d.areas.outside}</p>
      </section>

      {/* FAQ */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <h2 className="text-3xl font-bold text-forest">{d.faq.title}</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {d.faq.items.map((item) => (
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

      {/* Quote */}
      <section id="quote" className="scroll-mt-20 mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-bold text-forest">{d.quote.title}</h2>
        <p className="mt-3 text-body">{d.quote.body}</p>
        <div className="mt-8">
          <QuoteForm lang={lang} d={d} />
        </div>
        <div className="mt-6">
          <WhatsAppButton label={d.whatsappCta} message={waMessage} />
        </div>
      </section>
    </>
  );
}
