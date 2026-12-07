"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Pointer-driven 3D tilt. Children with data-depth shift in Z-parallax as the
// pointer moves; on touch devices it eases through a slow idle sway instead.
// Does nothing when the visitor prefers reduced motion.
export function Tilt3D({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let pointerActive = false;
    const t0 = performance.now();

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      pointerActive = true;
    };
    const leave = () => { pointerActive = false; };

    const tick = (now: number) => {
      if (!pointerActive) {
        const t = (now - t0) / 1000;
        tx = Math.sin(t * 0.6) * 0.6;
        ty = Math.cos(t * 0.45) * 0.4;
      }
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--rx", `${(-cy * 9).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(cx * 12).toFixed(2)}deg`);
      el.style.setProperty("--mx", cx.toFixed(3));
      el.style.setProperty("--my", cy.toFixed(3));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className={`tilt3d ${className}`}>
      <div className="tilt3d-stage">{children}</div>
    </div>
  );
}
