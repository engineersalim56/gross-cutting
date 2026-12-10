"use client";

import Image from "next/image";
import { useId, useState } from "react";

// Before/after compare slider. An <input type="range"> drives it, so it works
// with keyboard and touch and is announced by screen readers. The "after" image
// is revealed with clip-path (no layout shift).
export function CompareSlider({
  before,
  after,
  alt,
  beforeLabel,
  afterLabel,
  handleLabel,
}: {
  before: string;
  after: string;
  alt: string;
  beforeLabel: string;
  afterLabel: string;
  handleLabel: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl bg-sage">
      <Image src={before} alt={`${alt} (${beforeLabel})`} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={after} alt="" aria-hidden="true" fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-charcoal shadow-sm">{afterLabel}</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest shadow-sm">{beforeLabel}</span>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-forest shadow-lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 5l-5 5 5 5M13 5l5 5-5 5" /></svg>
        </span>
      </div>
      <label htmlFor={id} className="sr-only">{handleLabel}</label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-lime [&::-webkit-slider-runnable-track]:bg-transparent"
        style={{ touchAction: "pan-y" }}
      />
    </div>
  );
}
