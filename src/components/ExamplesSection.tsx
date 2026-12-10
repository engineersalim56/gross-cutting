import { examplePairs, exampleCopy, placesCopy } from "@/config/places";
import type { Locale } from "@/config/site";
import { CompareSlider } from "./CompareSlider";
import { Reveal } from "./Reveal";

export function ExamplesSection({ lang }: { lang: Locale }) {
  const c = exampleCopy[lang];
  return (
    <section className="mx-auto max-w-[120rem] px-5 py-8 md:px-20">
      <div className="rounded-3xl bg-sage p-6 md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-bold text-forest md:text-4xl">{c.title}</h2>
            <p className="mt-3 max-w-3xl text-body">{c.intro}</p>
          </div>
          <span className="rounded-full border border-forest/20 bg-white px-3 py-1 text-xs font-semibold text-forest">{placesCopy[lang].example}</span>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {examplePairs.map((p, i) => (
            <li key={p.id}>
              <Reveal delay={i * 100}>
                <CompareSlider before={p.before} after={p.after} alt={p.alt[lang]} beforeLabel={c.before} afterLabel={c.after} handleLabel={c.handle} />
                <h3 className="mt-3 font-semibold text-forest">{p.title[lang]}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
