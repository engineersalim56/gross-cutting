// Brand mark: a toothed saw blade with grass blades rising out of it,
// on a lime badge. Works on dark and light backgrounds.
const DISC =
  "M24.00 21.40L29.13 19.51L30.23 23.42L30.23 23.42L35.49 24.91L34.08 28.72L34.08 28.72L37.46 33.02L34.08 35.28L34.08 35.28L34.29 40.74L30.23 40.58L30.23 40.58L27.19 45.12L24.00 42.60L24.00 42.60L18.87 44.49L17.77 40.58L17.77 40.58L12.51 39.09L13.92 35.28L13.92 35.28L10.54 30.98L13.92 28.72L13.92 28.72L13.71 23.26L17.77 23.42L17.77 23.42L20.81 18.88L24.00 21.40Z";

export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="24" fill="#a0c46e" />
      <circle cx="24" cy="24" r="21.4" fill="none" stroke="#244037" strokeOpacity=".22" strokeWidth="1.2" />
      {/* grass blades */}
      <path d="M24.4 27C23.4 19 24 12 26.6 5.5 27.6 12.6 27.2 20 24.4 27Z" fill="#244037" />
      <path d="M21.2 27C19.6 21.5 19.6 16.5 20.8 11.5 23.2 16.2 23.4 21.8 21.2 27Z" fill="#2f604a" />
      <path d="M27.2 27C27.6 22 29.2 18 32 14.8 32.4 19.4 30.6 23.8 27.2 27Z" fill="#2f604a" />
      {/* blade disc */}
      <path d={DISC} fill="#244037" />
      <circle cx="24" cy="32" r="6.2" fill="#a0c46e" />
      <circle cx="24" cy="32" r="2.2" fill="#244037" />
    </svg>
  );
}

// Logo lockup: mark + wordmark. Use `tone="light"` on dark backgrounds.
export function Logo({ tone = "light", size = "size-11", compact = false }: { tone?: "light" | "dark"; size?: string; compact?: boolean }) {
  const main = tone === "light" ? "text-white" : "text-forest";
  const sub = tone === "light" ? "text-lime" : "text-forest-deep";
  return (
    <span className="flex min-w-0 items-center gap-3">
      <LogoMark className={`${size} shrink-0`} />
      <span className={`min-w-0 leading-none ${compact ? "max-[340px]:sr-only" : ""}`}>
        <span className={`block text-[1.05rem] font-extrabold tracking-tight ${main}`}>Malaysia Grass</span>
        <span className={`mt-1 ${compact ? "hidden min-[420px]:block" : "block"} whitespace-nowrap text-xs font-semibold tracking-[0.14em] ${sub}`}>CUTTING &amp; CLEANING</span>
      </span>
    </span>
  );
}
