import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { PlanBuilder } from "@/components/PlanBuilder";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/plans", d.plansPage.title, d.plansPage.intro);
}

export default async function PlansPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = d.plansPage;
  return (
    <>
      <PageHeader lang={lang} title={p.title} intro={p.intro} crumb={d.navMore.plans} path="/plans" />

      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="text-3xl font-bold text-forest">{p.tiersTitle}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.tiers.map((t) => (
            <li key={t.name} className="flex flex-col rounded-2xl border border-border bg-white p-6">
              <span className="w-fit rounded-full bg-sage px-3 py-1 text-sm font-semibold text-forest">{t.tag}</span>
              <h3 className="mt-4 text-xl font-bold text-charcoal">{t.name}</h3>
              <p className="mt-2 text-body">{t.best}</p>
              <p className="mt-4 text-sm font-semibold text-forest">{p.includesLabel}</p>
              <ul className="mt-2 space-y-1 text-sm text-body">
                {t.includes.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-[120rem] px-5 md:px-20 py-10">
          <h2 className="text-3xl font-bold text-forest">{p.builderTitle}</h2>
          <p className="mt-3 max-w-2xl text-body">{p.builderIntro}</p>
          <div className="mt-8">
            <PlanBuilder lang={lang} d={d} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="text-3xl font-bold text-forest">{p.guideTitle}</h2>
        <p className="mt-3 max-w-2xl text-body">{p.guideIntro}</p>
        <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">{p.guideTitle}</caption>
            <tbody>
              {p.guideRows.map((r) => (
                <tr key={r.lawn} className="border-b border-border last:border-0">
                  <th scope="row" className="w-1/2 p-4 font-medium text-charcoal">{r.lawn}</th>
                  <td className="p-4 text-body">{r.freq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-body">{p.guideNote}</p>
      </section>

      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-[120rem] px-5 md:px-20 py-10">
          <h2 className="text-2xl font-bold text-forest">{p.notesTitle}</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {p.notes.map((n) => (
              <li key={n} className="flex gap-3 text-charcoal">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-forest" />
                {n}
              </li>
            ))}
          </ul>
          <Link href={`/${lang}/services`} className="mt-6 inline-block font-semibold text-forest underline underline-offset-4">
            {d.nav.services} →
          </Link>
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
