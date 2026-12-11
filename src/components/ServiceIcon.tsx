// Line icons for the 13 services, keyed by service-page slug. Decorative: the service name is always next to them.
const paths: Record<string, string[]> = {
  "lawn-mowing-edging": ["M3.5 14.5h12.5", "M15 14.5L17.5 6H21", "M7 20a2.3 2.3 0 1 0 0-.01", "M16.5 20a2.3 2.3 0 1 0 0-.01"],
  "overgrown-grass-clearing": ["M4 20c0-6 1-10 3-14 1.200 4 2.300 8 2.300 14", "M10 20c0-7 2-12 5-15 .5 5 .2 10-1 15", "M16 20c0-4 1-7 4-10"],
  "recurring-grass-maintenance": ["M4 12a8 8 0 0 1 14-5.300", "M20 4v4h-4", "M20 12a8 8 0 0 1-14 5.300", "M4 20v-4h4"],
  "outdoor-area-cleaning": ["M12 3l1.800 4.700 4.700 1.800-4.700 1.800L12 16l-1.800-4.700-4.700-1.800 4.700-1.800z", "M18.500 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"],
  "home-garden-grass-cutting": ["M3.500 11L12 4l8.500 7", "M6 9.500V20h12V9.500", "M10 20v-5h4v5"],
  "hedge-shrub-trimming": ["M4 19v-6a3 3 0 0 1 3-3 3 3 0 0 1 3-3h4a3 3 0 0 1 3 3 3 3 0 0 1 3 3v6z", "M12 19v-4"],
  "leaf-blowing-cleaning": ["M10 19c-4 0-6-2-6-6 0-4 3-7 9-8 .5 6-1 14-3 14z", "M7 15l4-5", "M15 12h6", "M16 16h5", "M15 8h4"],
  "leaf-gathering-collection": ["M6 19c-2-8 3-13 12-14 0 9-4 14-12 14z", "M6 19l7-8", "M3 21l3-2"],
  "fish-pond-area-upkeep": ["M3 12c3-4 7-5 11-3l5-3v12l-5-3c-4 2-8 1-11-3z", "M7.500 11.500h.01"],
  "street-housing-estate-grass-cutting": ["M8.500 3L5 21", "M15.500 3L19 21", "M12 5v3", "M12 11v3", "M12 17v3"],
  "drain-ditch-canal-clearing": ["M3 9c3-2 6 2 9 0s6 2 9 0", "M3 15c3-2 6 2 9 0s6 2 9 0"],
  "roadside-riverside-shopfront-grass-cutting": ["M4 9l1-5h14l1 5", "M4 9a2.500 2.500 0 0 0 5 0 2.500 2.500 0 0 0 6 0 2.500 2.500 0 0 0 5 0", "M5 12v8h14v-8", "M10 20v-5h4v5"],
  "tree-cutting-trimming": ["M12 21v-6", "M12 15c-4 0-6-2-6-5a4 4 0 0 1 3-4 4 4 0 0 1 6 0 4 4 0 0 1 3 4c0 3-2 5-6 5z"],
};

export function ServiceIcon({ slug, className = "size-7" }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {(paths[slug] ?? paths["lawn-mowing-edging"]).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
