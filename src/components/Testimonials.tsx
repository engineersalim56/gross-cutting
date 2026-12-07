import type { Locale } from "@/config/site";
import { reviews } from "@/config/reviews";

function Quote({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4 18c0-6 3-10 9-12l1 2c-3 1.4-4.6 3.2-4.800 5.4H13V24H4v-6Zm15 0c0-6 3-10 9-12l1 2c-3 1.4-4.6 3.2-4.800 5.4H28V24h-9v-6Z" />
    </svg>
  );
}

// Dark testimonials band. It only ever shows real, permitted customer reviews from
// src/config/reviews.ts. Until some exist it shows what customers can expect instead,
// drawn from the same policies as the FAQ, and is not styled or worded as a quote.
export function Testimonials({ lang }: { lang: Locale }) {
  const ms = lang === "ms";
  const promises = ms
    ? [
        { t: "Sebut harga yang jelas", b: "Kami sahkan skop kerja dan harga sebelum anda meluluskan apa-apa, jadi anda tidak membayar untuk kerja yang tidak diminta." },
        { t: "Jadual yang boleh dipercayai", b: "Jika hujan atau keadaan tidak selamat, kami mesej anda sebelum menukar tarikh dan mencari tarikh baharu yang sesuai." },
        { t: "Hasil yang kemas", b: "Rumput dipotong, tepi dikemaskan dan kawasan dibersihkan mengikut skop yang dipersetujui, termasuk sama ada rumput dikutip." },
      ]
    : [
        { t: "A clear quote first", b: "We confirm the scope and price before you approve anything, so you never pay for work you did not ask for." },
        { t: "A schedule you can rely on", b: "If rain or unsafe conditions change a visit, we message you before moving the date and agree a new one." },
        { t: "A tidy finish", b: "Grass cut, edges neat and the area cleaned up to the agreed scope, including whether clippings are collected." },
      ];

  return (
    <section className="px-4 py-6">
      <div className="mx-auto max-w-[70rem] rounded-3xl bg-forest px-6 py-12 text-white md:px-12 md:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="border-l-4 border-lime pl-3 text-sm font-semibold text-lime">
              {reviews.length ? (ms ? "Testimoni" : "Testimonials") : ms ? "Apa yang anda boleh jangka" : "What to expect"}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight md:text-5xl">
              {reviews.length
                ? ms ? "Pelanggan percaya kami kerana butirannya." : "Clients trust us when details matter."
                : ms ? "Dibina untuk pelanggan yang mahu kerja siap tanpa kerumitan." : "Built for customers who want it done without the hassle."}
            </h2>
          </div>
          <p className="max-w-xs text-white/80">
            {reviews.length
              ? ms ? "Lihat apa kata pelanggan kami." : "See what our customers say."
              : ms ? "Ulasan pelanggan akan dipaparkan di sini selepas kami mendapat kebenaran untuk menerbitkannya." : "Customer reviews will appear here once we have permission to publish them."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.length
            ? reviews.map((r) => (
                <figure key={r.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Quote className="size-8 text-lime" />
                  <blockquote className="mt-5 flex-1 text-white/90">{r.text[lang]}</blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <span className="block font-semibold">{r.name}</span>
                    <span className="text-sm text-white/65">{[r.area, r.source].filter(Boolean).join(" · ")}</span>
                  </figcaption>
                </figure>
              ))
            : promises.map((p) => (
                <div key={p.t} className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10 motion-reduce:transition-none">
                  <span className="flex size-11 items-center justify-center rounded-full bg-lime text-forest">
                    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{p.t}</h3>
                  <p className="mt-3 text-white/80">{p.b}</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}
