// Real job photos supplied by the business. Add details only when they are true:
// every optional field is hidden until it has a value, so nothing is invented.
export type Project = {
  image: string;
  /** Short label, e.g. "Roadside grass cutting". Optional. */
  title?: { en: string; ms: string };
  /** Area in the Klang Valley, e.g. "Shah Alam". Optional. */
  area?: string;
  /** Service category used for the filter chips. Optional. */
  kind?: "hedge" | "slope" | "roadside" | "field";
};

const img = (n: number) => `/images/work/work-${String(n).padStart(2, "0")}.jpg`;

export const projects: Project[] = [
  { image: img(9), kind: "slope" },
  { image: img(10), kind: "slope" },
  { image: img(1), kind: "hedge" },
  { image: img(4), kind: "roadside" },
  { image: img(7), kind: "field" },
  { image: img(8), kind: "hedge" },
  { image: img(3), kind: "hedge" },
  { image: img(5), kind: "roadside" },
  { image: img(6), kind: "roadside" },
  { image: img(2), kind: "hedge" },
];

export const kindLabels = {
  en: { hedge: "Hedges and shrubs", slope: "Slopes and embankments", roadside: "Roadsides and streets", field: "Open grass and fields" },
  ms: { hedge: "Pagar dan pokok renek", slope: "Cerun dan tebing", roadside: "Tepi jalan dan jalan raya", field: "Rumput terbuka dan padang" },
} as const;
