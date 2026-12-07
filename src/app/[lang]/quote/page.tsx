import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/quote", d.quotePage.title, d.quotePage.intro);
}

export default async function QuotePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader lang={lang} title={d.quotePage.title} intro={d.quotePage.intro} crumb={d.nav.quote} path="/quote" />
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <p className="mb-6 text-body">{d.quote.body}</p>
        <QuoteForm lang={lang} d={d} />
        <div className="mt-6">
          <WhatsAppButton label={d.whatsappCta} message={d.whatsappMessage} />
        </div>
      </section>
    </>
  );
}
