import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, site } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ExamplesSection } from "@/components/ExamplesSection";
import { PlacesSection } from "@/components/PlacesSection";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/service-areas", lang === "ms" ? "Kawasan servis potong rumput" : "Grass cutting service areas", d.areasPage.intro);
}

export default async function ServiceAreasPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader lang={lang} title={d.areasPage.title} intro={d.areasPage.intro} crumb={d.areasPage.title} path="/service-areas" />
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="text-2xl font-bold text-forest">{d.areas.body}</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {site.areas.map((area) => (
            <li key={area} className="rounded-lg border border-border bg-white px-5 py-4 font-medium">{area}</li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-body">{d.areas.outside}</p>
      </section>
      <PlacesSection lang={lang} />
      <ExamplesSection lang={lang} />
      <CtaBand lang={lang} d={d} />
    </>
  );
}
