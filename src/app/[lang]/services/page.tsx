import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader lang={lang} title={d.servicesPage.title} intro={d.servicesPage.intro} crumb={d.nav.services} />

      <section className="mx-auto max-w-6xl space-y-6 px-4 py-14">
        {d.services.items.map((item) => (
          <article key={item.name} className="grid gap-6 rounded-lg border border-border bg-white p-6 md:grid-cols-3 md:p-8">
            <div>
              <h2 className="text-2xl font-semibold text-forest">{item.name}</h2>
              <p className="mt-3 text-body">{item.body}</p>
            </div>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-charcoal">{ms ? "Sesuai untuk" : "Suitable for"}</dt>
                <dd className="mt-1 text-body">{item.suitable}</dd>
              </div>
              <div>
                <dt className="font-semibold text-charcoal">{ms ? "Pengecualian" : "Exclusions"}</dt>
                <dd className="mt-1 text-body">{item.excludes}</dd>
              </div>
            </dl>
            <div className="flex items-start md:justify-end">
              <Link href={`/${lang}/quote`} className="inline-flex min-h-11 items-center rounded-md border-2 border-forest px-4 py-2 font-semibold text-forest hover:bg-sage">
                {d.nav.quote}
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-sage">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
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

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-2">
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
