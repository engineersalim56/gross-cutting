import { places, placesCopy } from "@/config/places";
import type { Locale } from "@/config/site";

export function PlacesSection({ lang }: { lang: Locale }) {
  const c = placesCopy[lang];
  return (
    <section id="places" className="mx-auto max-w-[120rem] scroll-mt-20 px-5 py-5 md:px-20">
      <h2 className="text-3xl font-bold text-forest">{c.title}</h2>
      <p className="mt-3 max-w-3xl text-body">{c.intro}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {places.map((g) => (
          <div key={g.title.en} className="rounded-2xl border border-border bg-white p-6">
            <h3 className="text-lg font-semibold text-forest">{g.title[lang]}</h3>
            <ul className="mt-3 space-y-2 text-body">
              {g.items[lang].map((it) => (
                <li key={it} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-body">{c.note}</p>
    </section>
  );
}
