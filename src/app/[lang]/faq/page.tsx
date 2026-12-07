import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { Testimonials } from "@/components/Testimonials";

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
      <section className="bg-cream">
        <div className="mx-auto max-w-[120rem] px-5 md:px-20 py-10">
          <FaqSection
            items={d.faq.items}
            lang={lang}
            eyebrow={lang === "ms" ? "Soalan lazim" : "Frequently asked questions"}
            title={lang === "ms" ? "Jawapan untuk soalan anda." : "Find answers to your questions."}
            intro={lang === "ms" ? "Pilih topik atau mesej kami di WhatsApp." : "Pick a topic, or message us on WhatsApp."}
          />
        </div>
      </section>
      <Testimonials lang={lang} />
      <CtaBand lang={lang} d={d} />
    </>
  );
}
