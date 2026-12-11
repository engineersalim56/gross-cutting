"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { kindLabels, type Project } from "@/config/projects";
import type { Locale } from "@/config/site";

type Kind = NonNullable<Project["kind"]>;

export function ProjectsGallery({ lang, alt, all, close, projects, hideFilter = false }: { lang: Locale; alt: string; all: string; close: string; projects: Project[]; hideFilter?: boolean }) {
  const [kind, setKind] = useState<Kind | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const labels = kindLabels[lang];
  const kinds = (Object.keys(labels) as Kind[]).filter((k) => projects.some((p) => p.kind === k));
  const shown = projects.filter((p) => kind === "all" || p.kind === kind);

  const show = (p: Project) => {
    setOpen(p);
    dialog.current?.showModal();
  };

  const chip = (active: boolean) =>
    `min-h-11 rounded-full border px-4 text-sm font-semibold transition ${active ? "border-forest bg-forest text-white" : "border-border bg-white text-forest hover:bg-sage"}`;

  return (
    <>
      {!hideFilter && <div role="group" aria-label={lang === "ms" ? "Tapis projek" : "Filter projects"} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")} className={chip(kind === "all")}>
          {all} ({projects.length})
        </button>
        {kinds.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={chip(kind === k)}>
            {labels[k]} ({projects.filter((p) => p.kind === k).length})
          </button>
        ))}
      </div>}

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
        {shown.map((p, idx) => {
          // Cards share every row equally: a lone last card spans the row, and two last cards split it,
          // so no row ends with an empty slot (2 columns on small screens, 3 on large).
          const n = shown.length;
          const rem3 = n % 3;
          const wide3 = idx >= n - rem3 && rem3 > 0;
          const lg = !wide3 ? "lg:col-span-2" : rem3 === 1 ? "lg:col-span-6" : "lg:col-span-3";
          const sm = n % 2 === 1 && idx === n - 1 ? "sm:col-span-2" : "";
          return (
          <li key={p.id ?? p.image} className={`${sm} ${lg}`}>
            <button
              type="button"
              onClick={() => show(p)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-[0_1px_2px_rgba(31,69,57,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(31,69,57,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className={`relative block aspect-[4/3] overflow-hidden bg-sage ${wide3 ? (rem3 === 1 ? "lg:aspect-[16/6]" : "lg:aspect-[16/9]") : ""} ${sm ? "sm:aspect-[16/9]" : ""}`}>
                {p.video && !p.image ? (
                  <video src={`${p.video.src}#t=0.1`} preload="metadata" muted playsInline aria-label={p.title[lang]} className="absolute inset-0 h-full w-full bg-charcoal object-cover" />
                ) : (
                  <Image src={p.image} alt={p.title[lang]} fill quality={90} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                )}
                {p.video && (
                  <span className="absolute left-2 top-2 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-sm">Video</span>
                )}
              </span>
              <span className="flex flex-1 flex-col p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-forest-deep">{labels[p.kind]}</span>
                <span className="mt-1 flex items-start justify-between gap-3 text-xl font-semibold leading-snug text-forest">
                  {p.title[lang]}
                  <span aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-forest-deep transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </span>
                <span className="mt-2 block text-body">{p.body[lang]}</span>
                {p.area && <span className="mt-3 block text-sm font-semibold text-charcoal">{p.area}</span>}
              </span>
            </button>
          </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        aria-label={alt}
        className="m-auto max-h-[92svh] max-w-[min(92vw,56rem)] overflow-hidden rounded-2xl bg-white p-0 backdrop:bg-charcoal/80"
      >
        {open && (
          <div className="relative">
            {open.video ? (
              <video src={open.video.src} poster={open.video.poster} controls preload="none" playsInline aria-label={open.title[lang]} className="max-h-[78svh] w-full bg-charcoal" />
            ) : (
              <Image src={open.image} alt={open.title[lang]} width={1400} height={1000} quality={90} sizes="90vw" className="h-auto max-h-[78svh] w-auto object-contain" />
            )}
            <div className="border-t border-border p-4">
              <p className="font-semibold text-forest">{open.title[lang]}</p>
              <p className="text-sm text-body">{open.body[lang]}</p>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 min-h-11 rounded-full bg-white/95 px-4 text-sm font-semibold text-forest shadow">
              {close}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
