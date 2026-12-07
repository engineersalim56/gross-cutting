import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/about", d.aboutPage.title, d.aboutPage.intro);
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const a = d.aboutPage;
  return (
    <>
      <PageHeader lang={lang} title={a.title} intro={a.intro} crumb={d.nav.about} path="/about" />

      <section className="mx-auto grid max-w-[120rem] items-center gap-10 px-5 md:px-20 py-5 md:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold text-forest">{a.storyTitle}</h2>
          <div className="mt-5 space-y-4 text-body">
            {a.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border-4 border-white shadow-xl">
          <Image src="/images/work/work-02.jpg" alt={d.work.alt} fill quality={90} sizes="(min-width: 768px) 384px, 90vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-sage">
        <div className="mx-auto max-w-[120rem] px-5 md:px-20 py-10">
          <h2 className="text-3xl font-bold text-forest">{a.valuesTitle}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v) => (
              <li key={v.title} className="rounded-xl border border-border bg-white p-6">
                <h3 className="text-lg font-semibold text-forest">{v.title}</h3>
                <p className="mt-2 text-body">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="text-3xl font-bold text-forest">{a.processTitle}</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-4">
          {a.process.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-white p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-forest text-sm font-bold text-white">{i + 1}</span>
              <h3 className="mt-4 font-semibold text-charcoal">{s.title}</h3>
              <p className="mt-2 text-sm text-body">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-border bg-cream">
        <div className="mx-auto max-w-[120rem] px-5 md:px-20 py-10">
          <h2 className="text-2xl font-bold text-forest">{a.forTitle}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {a.forItems.map((f) => (
              <li key={f} className="flex items-center gap-3 text-charcoal">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-forest" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
