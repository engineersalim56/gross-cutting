import Image from "next/image";
import { JOB_PHOTO_SIZE, jobs, type JobPhoto } from "@/config/jobs";
import type { Locale } from "@/config/site";

// Three real before-and-after jobs. Server component, no client JavaScript.
// Images carry explicit width and height (no layout shift), lazy loading and
// responsive sizes; alt text describes what is actually visible.
function Photo({ photo, lang, label, tone }: { photo: JobPhoto; lang: Locale; label: string; tone: "before" | "after" }) {
  return (
    <div className="relative aspect-square overflow-hidden bg-sage">
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        width={JOB_PHOTO_SIZE}
        height={JOB_PHOTO_SIZE}
        quality={90}
        sizes="(min-width: 1152px) 360px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
        className="h-full w-full object-cover"
      />
      <span
        className={`absolute left-2 top-2 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${tone === "after" ? "bg-lime text-charcoal" : "bg-white/95 text-forest"}`}
      >
        {label}
      </span>
    </div>
  );
}

export function BeforeAfterGrid({ lang }: { lang: Locale }) {
  const ms = lang === "ms";
  return (
    <ul className="grid gap-6">
      {jobs.map((job) => (
        <li key={job.id}>
          <figure className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(31,69,57,0.06)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:items-center">
            <div className="grid gap-0.5 bg-white sm:grid-cols-2">
              <Photo photo={job.before} lang={lang} label={ms ? "Sebelum" : "Before"} tone="before" />
              <Photo photo={job.after} lang={lang} label={ms ? "Selepas" : "After"} tone="after" />
            </div>
            <figcaption className="p-6 lg:p-8">
              <span className="block text-lg font-semibold leading-snug text-forest">{job.title[lang]}</span>
              <span className="mt-2 block text-body">{job.body[lang]}</span>
              {job.area && <span className="mt-3 block text-sm font-semibold text-charcoal">{job.area}</span>}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
