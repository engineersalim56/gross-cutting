"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export type Slide = { src: string; alt: string; badge?: string };

// Photo slideshow for page headers. Slides cross-fade with a small slide-in. It advances by itself
// every 5.5 s, pauses while the pointer or keyboard focus is inside, and does not auto-advance for
// visitors who prefer reduced motion. Arrows and dots work with touch, mouse and keyboard.
export function ImageCarousel({ slides, label, prev, next, goTo }: { slides: Slide[]; label: string; prev: string; next: string; goTo: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
  const n = slides.length;

  useEffect(() => {
    if (n < 2 || paused || reduced) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 5500);
    return () => clearTimeout(t);
  }, [i, n, paused, reduced]);

  const btn = "flex size-10 items-center justify-center rounded-full bg-white/90 text-forest shadow transition hover:bg-white focus-visible:outline-offset-2";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, k) => (
        <div
          key={s.src}
          role="group"
          aria-roledescription="slide"
          aria-label={`${k + 1} / ${n}`}
          aria-hidden={k !== i}
          className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${k === i ? "translate-x-0 opacity-100" : k < i ? "-translate-x-6 opacity-0" : "translate-x-6 opacity-0"}`}
        >
          <Image src={s.src} alt={s.alt} fill priority={k === 0} sizes="(min-width: 1024px) 50vw, 100vw" quality={88} className="object-cover" />
          {s.badge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">{s.badge}</span>}
        </div>
      ))}
      <span className="photo-shine" />
      {n > 1 && (
        <>
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            <button type="button" className={btn} aria-label={prev} onClick={() => setI((v) => (v - 1 + n) % n)}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" className={btn} aria-label={next} onClick={() => setI((v) => (v + 1) % n)}>
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
            {slides.map((s, k) => (
              <button key={s.src} type="button" aria-label={`${goTo} ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className="flex size-6 items-center justify-center">
                <span className={`block h-2.5 rounded-full bg-white shadow transition-all duration-300 ${k === i ? "w-6" : "w-2.5 opacity-70"}`} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
