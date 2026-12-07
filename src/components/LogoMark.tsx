// Original brand mark: three cut grass blades over a clean cutting line.
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="12" fill="#A3D65C" />
      <path d="M13 31c0-7 2-12 5-16 1 5 2 10 1 16Z" fill="#174D3C" />
      <path d="M20.5 31c0-9 2.5-16 6.5-21 1.5 6 2 14 .5 21Z" fill="#246B4B" />
      <path d="M29 31c1-6 3-10 7-13 .5 4 0 9-2 13Z" fill="#174D3C" />
      <path d="M9 35.5h30" stroke="#174D3C" strokeWidth="3" strokeLinecap="round" />
      <path d="M13 41h22" stroke="#174D3C" strokeOpacity=".45" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
