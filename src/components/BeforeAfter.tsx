import Image from "next/image";
import { JOB_PHOTO_SIZE, type Job, type JobPhoto } from "@/config/jobs";
import type { Locale } from "@/config/site";

// Three real before-and-after jobs. Server component, no client JavaScript.
// Images carry explicit width and height (no layout shift), lazy loading and
// responsive sizes; alt text describes what is actually visible.
function Photo({ photo, lang, label, tone }: { photo: JobPhoto; lang: Locale; label: string; tone: "before" | "after" }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-sage">
      <Image
        src={photo.src}
        alt={photo.alt[lang]}
        width={photo.width ?? JOB_PHOTO_SIZE}
        height={photo.height ?? JOB_PHOTO_SIZE}
        quality={90}
        sizes="(min-width: 640px) 48vw, 100vw"
        className="h-full w-full object-cover"
      />
      <span
        className={`absolute left-2 top-2 rounded-full px-3.5 py-1.5 text-sm font-semibold shadow-sm ${tone === "after" ? "bg-lime text-charcoal" : "bg-white/95 text-forest"}`}
      >
        {label}
      </span>
    </div>
  );
}

export function BeforeAfterGrid({ lang, jobs }: { lang: Locale; jobs: Job[] }) {
  const ms = lang === "ms";
  return (
    <ul className="grid gap-8">
      {jobs.map((job) => (
        <li key={job.id}>
          <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(31,69,57,0.06)]">
            <div className="grid gap-0.5 bg-white sm:grid-cols-2">
              <Photo photo={job.before} lang={lang} label={ms ? "Sebelum" : "Before"} tone="before" />
              <Photo photo={job.after} lang={lang} label={ms ? "Selepas" : "After"} tone="after" />
            </div>
            <div className="border-t border-border p-6 md:p-8">
              <h3 className="text-xl font-bold leading-snug text-forest md:text-2xl">{job.title[lang]}</h3>
              <p className="mt-2 max-w-3xl text-body">{job.body[lang]}</p>
              {job.area && <p className="mt-3 text-sm font-semibold text-charcoal">{job.area}</p>}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
