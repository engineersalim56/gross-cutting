import Image from "next/image";
import Link from "next/link";
import { placeCards, placesCopy } from "@/config/places";
import type { Locale } from "@/config/site";
import { Reveal } from "./Reveal";

// Photo cards for the kinds of property we work on. The photos are examples
// and are marked "Example image" on each card.
export function PlacesSection({ lang }: { lang: Locale }) {
  const c = placesCopy[lang];
  return (
    <section id="places" className="mx-auto max-w-[120rem] scroll-mt-20 px-5 py-8 md:px-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-forest-deep">{lang === "ms" ? "Siapa yang kami bantu" : "Who we work for"}</p>
      <h2 className="mt-2 text-3xl font-bold text-forest md:text-4xl">{c.title}</h2>
      <p className="mt-3 max-w-3xl text-body">{c.intro}</p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {placeCards.map((card, i) => (
          <li key={card.image}>
            <Reveal delay={(i % 3) * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(31,69,57,0.06)] transition duration-300 hover:-translate-y-1 hover:border-forest-deep/40 hover:shadow-[0_18px_40px_-18px_rgba(31,69,57,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div className="relative aspect-[3/2] overflow-hidden bg-sage">
                  <Image
                    src={card.image}
                    alt={card.alt[lang]}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/35 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">{c.example}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug text-forest">{card.title[lang]}</h3>
                  <p className="mt-2 text-body">{card.body[lang]}</p>
                  <Link href={`/${lang}/services/${card.service}`} className="mt-auto inline-flex min-h-11 items-center pt-3 font-semibold text-forest-deep underline-offset-4 hover:underline">
                    {lang === "ms" ? "Lihat perkhidmatan" : "See the service"} →
                  </Link>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-body">{c.exampleNote} {c.note}</p>
    </section>
  );
}
