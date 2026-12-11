import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd, localBusinessLd } from "@/lib/seo";
import Image from "next/image";
import { areaPages, getAreaPage, areaCopy, areaExtra } from "@/config/area-pages";
import { servicePages } from "@/config/service-pages";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return site.locales.flatMap((lang) => areaPages.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const area = getAreaPage(slug);
  if (!isLocale(lang) || !area) return {};
  const c = areaCopy(lang, area.name, area.slug);
  return pageMetadata(lang, `/service-areas/${slug}`, c.seoTitle, c.seoDescription);
}

export default async function AreaPage({ params }: Props) {
  const { lang, slug } = await params;
  const area = getAreaPage(slug);
  if (!isLocale(lang) || !area) notFound();
  const d = getDictionary(lang);
  const c = areaCopy(lang, area.name, area.slug);
  const ms = lang === "ms";
  const x = areaExtra(lang, area.slug)!;
  const names = d.services.items;
  const photoAlt = ms ? { before: "Sebelum: kawasan berumput tinggi sebelum dibersihkan", after: "Selepas: kawasan yang sudah dipotong dan dikemas" } : { before: "Before: overgrown area before cutting and clearing", after: "After: the same area cut and tidied" };
  const url = `${site.url}/${lang}/service-areas/${slug}`;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: d.breadcrumbHome, url: `${site.url}/${lang}` },
          { name: c.breadcrumbAreas, url: `${site.url}/${lang}/service-areas` },
          { name: area.name, url },
        ])}
      />
      <JsonLd data={faqLd} />
      <JsonLd data={localBusinessLd(lang)} />

      <PageHeader lang={lang} title={c.title} intro={c.lead} crumb={area.name} image={area.hero} imageAlt={ms ? `Kerja potong rumput dan kemas kawasan luar oleh pasukan kami, sesuai untuk ${area.name}` : `Grass cutting and outdoor tidying by our team, the kind of work we quote for in ${area.name}`} />

      <section className="mx-auto grid max-w-[120rem] gap-8 px-5 py-10 md:px-20 lg:grid-cols-[3fr_2fr]">
        <div>
          <h2 className="text-2xl font-bold text-forest">{x.aboutTitle}</h2>
          {x.about.map((p) => (
            <p key={p} className="mt-3 text-body">{p}</p>
          ))}
        </div>
        <div className="rounded-2xl border border-border bg-sage/50 p-6">
          <h3 className="font-semibold text-charcoal">{ms ? `Hartanah di ${area.name} yang kami boleh bantu` : `Properties in ${area.name} we can help with`}</h3>
          <ul className="mt-3 grid gap-2 text-body">
            {x.props.map((p) => (
              <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-forest-deep">✓</span>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[120rem] px-5 py-10 md:px-20">
          <h2 className="text-2xl font-bold text-forest">{ms ? `Perkhidmatan yang paling kerap diminta di ${area.name}` : `Services most often asked for in ${area.name}`}</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {area.featured.map((slugF, i) => {
              const sp = servicePages.find((p) => p.slug === slugF)!;
              return (
                <li key={slugF} className="flex flex-col rounded-2xl border border-border bg-warm p-5">
                  <h3 className="font-semibold text-charcoal">{names[sp.index].name}</h3>
                  <p className="mt-2 flex-1 text-body">{x.reasons[i]}</p>
                  <Link href={`/${lang}/services/${slugF}`} className="mt-4 inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
                    {ms ? "Lihat butiran" : "See details"} →
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {([[area.before, photoAlt.before, ms ? "Sebelum" : "Before"], [area.after, photoAlt.after, ms ? "Selepas" : "After"]] as const).map(([src, alt, tag]) => (
              <figure key={tag} className="overflow-hidden rounded-2xl border border-border">
                <div className="relative aspect-[4/3] bg-sage">
                  <Image src={src} alt={alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="px-4 py-3 text-sm font-semibold text-forest">{tag}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-3 text-sm text-body">{ms ? "Foto sebelum dan selepas daripada kerja kami; lokasi tepat tidak dinyatakan." : "Before and after photos from our work; the exact location is not shown."}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] px-5 py-8 md:px-20">
        <h2 className="text-2xl font-bold text-forest">{c.servicesTitle}</h2>
        <p className="mt-2 text-body">{c.servicesIntro}</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {servicePages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${lang}/services/${p.slug}`} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3 font-medium text-charcoal transition hover:border-forest-deep/50 hover:bg-sage/50">
                {d.services.items[p.index].name}
                <span aria-hidden="true" className="text-forest-deep">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[120rem] gap-8 px-5 py-10 md:px-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-forest">{c.howTitle}</h2>
            <p className="mt-3 text-body">{c.howBody}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href={`/${lang}/quote`} className="btn btn-primary">{d.nav.quote}</Link>
              <WhatsAppButton label={d.whatsappCta} message={c.waMessage(area.name)} />
            </div>
            <h3 className="mt-8 font-semibold text-charcoal">{c.otherTitle}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areaPages.filter((a) => a.slug !== slug).map((a) => (
                <li key={a.slug}>
                  <Link href={`/${lang}/service-areas/${a.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border bg-warm px-4 text-sm font-semibold text-forest hover:bg-sage">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/service-areas`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
              {c.allAreas} →
            </Link>
            <p className="mt-4 text-body">{d.areas.outside}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-forest">{c.faqTitle}</h2>
            <div className="mt-4 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
              {c.faqs.map((f) => (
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
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
