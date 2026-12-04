import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ lang: string }> };

const workImages = Array.from({ length: 10 }, (_, i) => `/images/work/work-${String(i + 1).padStart(2, "0")}.jpg`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/our-work", lang === "ms" ? "Hasil kerja potong rumput" : "Our grass cutting work", d.workPage.intro);
}

export default async function OurWorkPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader lang={lang} title={d.workPage.title} intro={d.workPage.intro} crumb={d.workPage.title} path="/our-work" />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workImages.map((src, i) => (
            <figure key={src} className="overflow-hidden rounded-lg border border-border bg-white">
              <div className="relative aspect-[4/3]">
                <Image src={src} alt={d.work.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" priority={i < 2} />
              </div>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
