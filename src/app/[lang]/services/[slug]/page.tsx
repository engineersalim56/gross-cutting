import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd, localBusinessLd, serviceLd } from "@/lib/seo";
import { servicePages, getServicePage, servicePath } from "@/config/service-pages";
import { serviceSlides } from "@/config/service-images";
import { projectCategories } from "@/config/project-categories";
import { RelatedServices } from "@/components/RelatedServices";
import { projects } from "@/config/projects";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return site.locales.flatMap((lang) => servicePages.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!isLocale(lang) || !page) return {};
  return pageMetadata(lang, `/services/${slug}`, page[lang].seoTitle, page[lang].seoDescription);
}

export default async function ServicePage({ params }: Props) {
  const { lang, slug } = await params;
  const page = getServicePage(slug);
  if (!isLocale(lang) || !page) notFound();

  const d = getDictionary(lang);
  const ms = lang === "ms";
  const item = d.services.items[page.index];
  const copy = page[lang];
  const slideSrcs = serviceSlides[page.index % serviceSlides.length];
  const slides = slideSrcs.map((src) => {
    const isExample = src.startsWith("/images/places/");
    const jobNote = projects.find((x) => x.image === src)?.body[lang] ?? "";
    return {
      src,
      alt: isExample ? (ms ? `Contoh kawasan untuk ${item.name}` : `Example of a place for ${item.name}`) : jobNote ? `${item.name}: ${jobNote}` : item.name,
      badge: isExample ? (ms ? "Imej contoh" : "Example image") : undefined,
    };
  });

  const related = page.related
    .map((s) => getServicePage(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const L = ms
    ? {
        home: "Laman utama",
        glance: "Ringkasan",
        suitable: "Sesuai untuk",
        notIncluded: "Tidak termasuk",
        pricing: "Harga",
        pricingBody: "Disebut harga selepas kami melihat gambar atau tapak. Kami tidak menerbitkan harga tetap.",
        areas: "Kawasan",
        included: "Apa yang termasuk",
        factors: "Apa yang mempengaruhi sebut harga",
        factorsIntro: "Kami menilai perkara ini daripada gambar dan butiran yang anda hantar:",
        howTitle: "Cara ia berfungsi",
        areasTitle: "Di mana kami bekerja",
        areasBody: "Kami kini melayani kawasan berikut di Klang Valley:",
        areasLink: "Lihat kawasan perkhidmatan",
        areasOutside: d.areas.outside,
        faqTitle: "Soalan lazim tentang perkhidmatan ini",
        relatedTitle: "Perkhidmatan berkaitan",
        viewService: "Lihat perkhidmatan",
        allServices: "Semua perkhidmatan",
        example: "Imej contoh",
        examplesTitle: "Imej contoh kawasan",
        quote: d.nav.quote,
      }
    : {
        home: "Home",
        glance: "At a glance",
        suitable: "Suitable for",
        notIncluded: "Not included",
        pricing: "Pricing",
        pricingBody: "Quoted after we see your photos or the site. We do not publish fixed prices.",
        areas: "Areas",
        included: "What is included",
        factors: "What affects your quote",
        factorsIntro: "We look at these from the photos and details you send:",
        howTitle: "How it works",
        areasTitle: "Where we work",
        areasBody: "We currently serve these areas in the Klang Valley:",
        areasLink: "See service areas",
        areasOutside: d.areas.outside,
        faqTitle: "Questions about this service",
        relatedTitle: "Related services",
        viewService: "View service",
        allServices: "All services",
        example: "Example image",
        examplesTitle: "Example areas",
        quote: d.nav.quote,
      };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: L.home, url: `${site.url}/${lang}` },
          { name: d.nav.services, url: `${site.url}/${lang}/services` },
          { name: item.name, url: `${site.url}${servicePath(lang, slug)}` },
        ])}
      />
      <JsonLd data={serviceLd(lang, slug) ?? {}} />
      <JsonLd data={faqLd} />
      <JsonLd data={localBusinessLd(lang)} />

      <PageHeader
        lang={lang}
        title={item.name}
        intro={copy.lead}
        crumb={item.name}
        image={slides[0].src}
        imageAlt={slides[0].alt}
        imageBadge={slides[0].badge}
        slides={slides}
      />

      <nav aria-label={ms ? "Jejak halaman" : "Breadcrumb"} className="mx-auto max-w-[120rem] px-5 pt-6 md:px-20">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-body">
          <li><Link href={`/${lang}`} className="underline-offset-4 hover:underline">{L.home}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/${lang}/services`} className="underline-offset-4 hover:underline">{d.nav.services}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-charcoal">{item.name}</li>
        </ol>
      </nav>

      <section className="mx-auto grid max-w-[120rem] gap-8 px-5 py-8 md:px-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
          <h2 className="text-2xl font-bold text-forest">{L.included}</h2>
          <ul className="mt-4 space-y-3">
            {copy.includes.map((x) => (
              <li key={x} className="flex gap-3 text-body">
                <svg viewBox="0 0 24 24" className="mt-1 size-5 shrink-0 text-forest-deep" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                <span>{x}</span>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-2xl font-bold text-forest">{L.factors}</h2>
          <p className="mt-2 text-body">{L.factorsIntro}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-body">
            {copy.quoteFactors.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>

        <aside aria-labelledby="glance-title" className="h-fit rounded-2xl bg-sage p-6 md:p-8">
          <h2 id="glance-title" className="text-2xl font-bold text-forest">{L.glance}</h2>
          <dl className="mt-4 space-y-5 text-sm">
            <div>
              <dt className="font-semibold text-charcoal">{L.suitable}</dt>
              <dd className="mt-1 text-body">{item.suitable}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">{L.notIncluded}</dt>
              <dd className="mt-1 text-body">{item.excludes}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">{L.pricing}</dt>
              <dd className="mt-1 text-body">{L.pricingBody}</dd>
            </div>
            <div>
              <dt className="font-semibold text-charcoal">{L.areas}</dt>
              <dd className="mt-1 text-body">{site.areas.join(", ")}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn btn-primary">{L.quote}</Link>
            <WhatsAppButton label={d.whatsappCta} message={d.whatsappMessage} />
          </div>
        </aside>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[120rem] px-5 py-10 md:px-20">
          <h2 className="text-2xl font-bold text-forest">{L.howTitle}</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-4">
            {d.how.steps.map((step, i) => (
              <li key={step.title} className="rounded-lg border border-border bg-warm p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-charcoal">{step.title}</h3>
                <p className="mt-2 text-sm text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-[120rem] gap-8 px-5 py-10 md:px-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-forest">{L.areasTitle}</h2>
          <p className="mt-3 text-body">{L.areasBody}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {site.areas.map((a) => (
              <li key={a} className="rounded-full border border-border bg-white px-4 py-1.5 text-sm font-semibold text-forest">{a}</li>
            ))}
          </ul>
          <p className="mt-3 text-body">{L.areasOutside}</p>
          <Link href={`/${lang}/service-areas`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
            {L.areasLink} →
          </Link>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-forest">{L.faqTitle}</h2>
          <div className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
            {copy.faqs.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-charcoal transition hover:bg-sage/60">
                  {f.q}
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-forest transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </summary>
                <p className="px-5 pb-5 text-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices
        lang={lang}
        title={L.relatedTitle}
        intro={ms ? "Layari perkhidmatan lain yang sering diminta bersama perkhidmatan ini." : "Browse other services often requested together with this one."}
        items={related.map((r) => ({ slug: r.slug, name: d.services.items[r.index].name, body: d.services.items[r.index].body }))}
        allProjectsHref={`/${lang}/projects`}
        allProjectsLabel={ms ? "Semua projek" : "All projects"}
        chips={projectCategories.filter((c) => c.services.includes(slug)).map((c) => ({ href: `/${lang}/projects/${c.slug}`, label: c[lang].title }))}
      />

      <CtaBand lang={lang} d={d} />
    </>
  );
}
