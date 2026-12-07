import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/faq", d.faqPage.title, d.faqPage.intro);
}

export default async function FaqPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);

  const faqLd = {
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
      <JsonLd data={faqLd} />
      <PageHeader lang={lang} title={d.faqPage.title} intro={d.faqPage.intro} crumb={d.navExtra.faq} />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="divide-y divide-border border-y border-border">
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
      </section>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
