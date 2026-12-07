"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type HeroSlide = { src: string; alt: string; caption: string; illustrative?: boolean; position?: string };

// Full-bleed image carousel with the page copy layered on top.
// Autoplay pauses on hover/focus and is off for reduced-motion users.
export function HeroCarousel({
  slides,
  children,
  labels,
  className = "",
}: {
  slides: HeroSlide[];
  children: ReactNode;
  labels: { prev: string; next: string; go: string; region: string; illustrative: string };
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const count = slides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || reduced || count < 2) return;
    const t = window.setTimeout(() => go(index + 1), 6500);
    return () => window.clearTimeout(t);
  }, [index, paused, reduced, count, go]);

  const slide = slides[index];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={labels.region}
      className={`relative isolate overflow-hidden bg-charcoal text-white [touch-action:pan-y] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = { x: t.clientX, y: t.clientY };
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const start = touch.current;
        touch.current = null;
        setPaused(false);
        if (!start) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        const dy = t.clientY - start.y;
        // Horizontal swipe only; vertical scrolling stays untouched.
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden={false} className="absolute inset-0 -z-20">
        {slides.map((s, i) => (
          <div
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${count}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={i === index ? s.alt : ""}
              fill
              priority={i === 0}
              quality={85}
              sizes="100vw"
              style={s.position ? { objectPosition: s.position } : undefined}
              className={`object-cover ${i === index && !reduced ? "hero-zoom" : ""}`}
            />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-charcoal/70 to-transparent" />

      <div className="mx-auto flex min-h-[min(84svh,46rem)] max-w-6xl flex-col justify-center px-4 py-16 lg:py-24">
        {children}
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-4 pb-6">
          <p className="max-w-[60%] text-xs font-medium text-white/80 sm:text-sm" aria-live="polite">
            {slide.illustrative && <span className="mr-2 rounded-full bg-white/15 px-2 py-0.5 text-[0.7rem]">{labels.illustrative}</span>}
            {slide.caption}
          </p>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 sm:flex">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={labels.go.replace("{n}", String(i + 1))}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group flex size-6 items-center justify-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-7 bg-lime" : "w-1.5 bg-white/50 group-hover:bg-white"}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" aria-label={labels.prev} onClick={() => go(index - 1)} className="flex size-11 items-center justify-center rounded-lg border border-white/30 bg-white/10 backdrop-blur transition hover:bg-white/25">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" aria-label={labels.next} onClick={() => go(index + 1)} className="flex size-11 items-center justify-center rounded-lg border border-white/30 bg-white/10 backdrop-blur transition hover:bg-white/25">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
