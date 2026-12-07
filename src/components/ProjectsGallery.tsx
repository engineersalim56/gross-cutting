"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { kindLabels, projects, type Project } from "@/config/projects";
import type { Locale } from "@/config/site";

type Kind = NonNullable<Project["kind"]>;

export function ProjectsGallery({ lang, alt, all, close }: { lang: Locale; alt: string; all: string; close: string }) {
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
      <div role="group" aria-label={lang === "ms" ? "Tapis projek" : "Filter projects"} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")} className={chip(kind === "all")}>
          {all} ({projects.length})
        </button>
        {kinds.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={chip(kind === k)}>
            {labels[k]} ({projects.filter((p) => p.kind === k).length})
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((p) => (
          <li key={p.image} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => show(p)}
              className="group block w-full overflow-hidden rounded-xl border border-border bg-white text-left shadow-sm transition hover:shadow-lg"
            >
              <Image src={p.image} alt={p.title?.[lang] ?? alt} width={900} height={700} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full transition duration-500 group-hover:scale-[1.03]" />
              {(p.title || p.area || p.kind) && (
                <span className="block border-t border-border px-4 py-3 text-sm">
                  <span className="block font-semibold text-forest">{p.title?.[lang] ?? (p.kind ? labels[p.kind] : "")}</span>
                  {p.area && <span className="block text-body">{p.area}</span>}
                </span>
              )}
            </button>
          </li>
        ))}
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
            <Image src={open.image} alt={open.title?.[lang] ?? alt} width={1400} height={1000} sizes="90vw" className="h-auto max-h-[86svh] w-auto object-contain" />
            <button type="button" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 min-h-11 rounded-full bg-white/95 px-4 text-sm font-semibold text-forest shadow">
              {close}
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
