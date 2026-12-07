import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, site, whatsappLink } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/contact", d.contactPage.title, d.contactPage.intro);
}

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const c = d.contactPage;
  const wa = whatsappLink(d.whatsappMessage);
  const hasMethods = Boolean(wa || site.phone || site.email);
  return (
    <>
      <PageHeader lang={lang} title={c.title} intro={c.intro} crumb={d.nav.contact} path="/contact" banner="/images/team/equipment-wide.jpg" />

      <section className="mx-auto grid max-w-[120rem] gap-10 px-5 md:px-20 py-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-forest">{c.methodsTitle}</h2>
            {hasMethods ? (
              <ul className="mt-4 space-y-3">
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-between rounded-xl border border-border bg-white px-4 font-semibold text-forest hover:bg-sage">
                      {c.whatsapp} <span aria-hidden="true">→</span>
                    </a>
                  </li>
                )}
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex min-h-12 items-center justify-between rounded-xl border border-border bg-white px-4 font-semibold text-forest hover:bg-sage">
                      {c.phone}: {site.phone}
                    </a>
                  </li>
                )}
                {site.email && (
                  <li>
                    <a href={`mailto:${site.email}`} className="flex min-h-12 items-center justify-between rounded-xl border border-border bg-white px-4 font-semibold text-forest hover:bg-sage">
                      {c.email}: {site.email}
                    </a>
                  </li>
                )}
              </ul>
            ) : (
              <p className="mt-4 text-body">{c.notConfigured}</p>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-forest">{c.areaTitle}</h2>
            <p className="mt-3 text-body">{c.areaBody}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-forest">{c.nextTitle}</h2>
            <ol className="mt-4 space-y-3">
              {c.next.map((n, i) => (
                <li key={n} className="flex gap-3 text-charcoal">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-forest text-xs font-bold text-white">{i + 1}</span>
                  {n}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-forest">{c.formTitle}</h2>
          <p className="mb-6 mt-2 text-body">{c.formIntro}</p>
          <QuoteForm lang={lang} d={d} />
        </div>
      </section>
    </>
  );
}
