"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Scroll-linked depth: every element with data-speed moves at its own rate,
// so background, subject and copy separate visibly as the visitor scrolls.
// Uses one rAF-throttled listener and composited transforms only.
export function ScrollHero({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const planes = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const range = rect.height + window.innerHeight;
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / range));
      for (const plane of planes) {
        const speed = Number(plane.dataset.speed) || 0;
        plane.style.transform = `translate3d(0, ${(-p * speed * 240).toFixed(1)}px, 0)`;
      }
      el.style.setProperty("--p", p.toFixed(3));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
