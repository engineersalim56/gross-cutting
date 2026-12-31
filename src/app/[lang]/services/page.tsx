import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site, localeTag } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd, localBusinessLd, serviceId } from "@/lib/seo";
import { slugForIndex } from "@/config/service-pages";
import { projects } from "@/config/projects";
import { serviceImages, serviceExamples } from "@/config/service-images";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { EquipmentSection } from "@/components/EquipmentSection";
import { PlacesSection } from "@/components/PlacesSection";
import { CtaBand } from "@/components/CtaBand";


type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  const title = lang === "ms" ? "Perkhidmatan potong rumput di Klang Valley" : "Grass cutting services in Klang Valley";
  return pageMetadata(lang, "/services", title, d.servicesPage.intro);
}

export default async function ServicesPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const ms = lang === "ms";

  return (
    <>
      <JsonLd data={breadcrumbLd([
        { name: d.breadcrumbHome, url: `${site.url}/${lang}` },
        { name: d.nav.services, url: `${site.url}/${lang}/services` },
      ])} />
      <JsonLd data={localBusinessLd(lang)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": d.services.items.map((item, i) => ({
            "@type": "Service",
            ...(slugForIndex(i) ? { "@id": serviceId(lang, slugForIndex(i)!), url: `${site.url}/${lang}/services/${slugForIndex(i)}` } : {}),
            name: item.name,
            description: item.body,
            serviceType: item.name,
            provider: { "@id": `${site.url}/#business` },
            areaServed: [...site.areas.map((area) => ({ "@type": "City", name: area })), { "@type": "AdministrativeArea", name: site.areaRegion }],
            inLanguage: localeTag[lang],
          })),
        }}
      />
      <PageHeader lang={lang} title={d.servicesPage.title} intro={d.servicesPage.intro} crumb={d.nav.services} />

      <section className="mx-auto max-w-[120rem] space-y-6 px-5 md:px-20 py-5">
        {d.services.items.map((item, i) => (
          <article key={item.name} className={`grid overflow-hidden rounded-2xl border border-border bg-white md:grid-cols-2`}>
            <div className={`relative min-h-52 md:min-h-full ${i % 2 === 0 ? "" : "md:order-2"}`}>
              <Image src={serviceImages[i % serviceImages.length]} alt={`${item.name}: ${projects.find((x) => x.image === serviceImages[i % serviceImages.length])?.body[lang] ?? ""}`.replace(/: $/, "")} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              {serviceImages[i % serviceImages.length].startsWith("/images/places/") && (
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">{ms ? "Imej contoh" : "Example image"}</span>
              )}
            </div>
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-forest">{item.name}</h2>
              <p className="mt-3 text-body">{item.body}</p>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-charcoal">{ms ? "Sesuai untuk" : "Suitable for"}</dt>
                  <dd className="mt-1 text-body">{item.suitable}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-charcoal">{ms ? "Pengecualian" : "Exclusions"}</dt>
                  <dd className="mt-1 text-body">{item.excludes}</dd>
                </div>
              </dl>
              {serviceExamples[i] && (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-forest-deep">{ms ? "Lebih banyak imej contoh" : "More example images"}</p>
                  <ul className="mt-2 flex gap-3">
                    {serviceExamples[i].map((n) => (
                      <li key={n} className="relative aspect-[3/2] w-28 overflow-hidden rounded-lg border border-border sm:w-36">
                        {slugForIndex(i) && (
                          <Link href={`/${lang}/services/${slugForIndex(i)}`} aria-label={`${ms ? "Lihat butiran" : "See details"}: ${item.name}`} className="absolute inset-0 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-deep" />
                        )}
                        <Image src={`/images/places/${n}.webp`} alt={ms ? "Contoh kawasan untuk perkhidmatan ini" : "Example of a place for this service"} fill sizes="144px" className="object-cover transition duration-500 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100" />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/${lang}/quote`} className="btn btn-primary">
                  {d.nav.quote}
                </Link>
                {slugForIndex(i) && (
                  <Link href={`/${lang}/services/${slugForIndex(i)}`} className="btn btn-outline" aria-label={`${ms ? "Lihat butiran" : "See details"}: ${item.name}`}>
                    {ms ? "Lihat butiran" : "See details"} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <PlacesSection lang={lang} />
      <EquipmentSection lang={lang} />

      <section className="bg-white">
        <div className="mx-auto grid max-w-[120rem] gap-8 px-5 md:px-20 py-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-forest">{d.servicesPage.included.title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
              {d.servicesPage.included.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-forest">{d.servicesPage.excluded.title}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
              {d.servicesPage.excluded.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[120rem] gap-8 px-5 md:px-20 py-5 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold text-forest">{d.servicesPage.recurring.title}</h2>
          <p className="mt-3 text-body">{d.servicesPage.recurring.body}</p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-forest">{d.servicesPage.pricing.title}</h2>
          <p className="mt-3 text-body">{d.servicesPage.pricing.body}</p>
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
