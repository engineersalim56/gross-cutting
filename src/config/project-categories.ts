// Category pages for the real job photos (/[lang]/projects/[slug]).
// One page per kind of work, not one per photo: a single photo with one caption would be a
// thin page. Photos and captions come from `projects` (and anything added in the admin).

import type { Project } from "@/config/projects";

export type ProjectCategory = {
  slug: string;
  kind: Project["kind"];
  /** Two real job photos for the page-header slideshow; they must show this kind of work. */
  images: string[];
  /** Related service pages, by slug. */
  services: string[];
  en: { title: string; seoTitle: string; seoDescription: string; lead: string };
  ms: { title: string; seoTitle: string; seoDescription: string; lead: string };
};

export const projectCategories: ProjectCategory[] = [
  {
    slug: "hedges-and-shrubs",
    images: ["/images/work/work-01.jpg", "/images/work/work-09.jpg"],
    kind: "hedge",
    services: ["hedge-shrub-trimming", "home-garden-grass-cutting", "tree-cutting-trimming"],
    en: {
      title: "Hedge and shrub trimming jobs",
      seoTitle: "Hedge & Shrub Trimming: Our Work | Klang Valley",
      seoDescription: "Real photos of hedges and shrubs we trimmed at building entrances, estate entrances and roadsides in the Klang Valley.",
      lead: "Photos from hedge and shrub jobs by our team. Each caption says only what is visible in the photo.",
    },
    ms: {
      title: "Kerja pangkas pagar dan pokok renek",
      seoTitle: "Pangkas Pagar & Pokok Renek: Hasil Kerja Kami | Klang Valley",
      seoDescription: "Gambar sebenar pagar dan pokok renek yang kami pangkas di pintu masuk bangunan, pintu masuk kawasan dan tepi jalan di Klang Valley.",
      lead: "Gambar daripada kerja pagar dan pokok renek oleh pasukan kami. Setiap keterangan hanya menyatakan apa yang kelihatan dalam gambar.",
    },
  },
  {
    slug: "slopes-and-embankments",
    images: ["/images/work/work-08.jpg", "/images/work/work-10.jpg"],
    kind: "slope",
    services: ["overgrown-grass-clearing", "roadside-riverside-shopfront-grass-cutting", "recurring-grass-maintenance"],
    en: {
      title: "Slope and embankment cutting jobs",
      seoTitle: "Slope & Embankment Grass Cutting: Our Work | Klang Valley",
      seoDescription: "Real photos of grass cutting on slopes and embankments by our team in the Klang Valley.",
      lead: "Photos from slope and embankment jobs by our team, cut with brush cutters. Each caption says only what is visible in the photo.",
    },
    ms: {
      title: "Kerja potong rumput cerun dan tebing",
      seoTitle: "Potong Rumput Cerun & Tebing: Hasil Kerja Kami | Klang Valley",
      seoDescription: "Gambar sebenar kerja memotong rumput di cerun dan tebing oleh pasukan kami di Klang Valley.",
      lead: "Gambar daripada kerja cerun dan tebing oleh pasukan kami, dipotong dengan mesin pemotong. Setiap keterangan hanya menyatakan apa yang kelihatan dalam gambar.",
    },
  },
  {
    slug: "roadsides-and-streets",
    images: ["/images/work/work-04.jpg", "/images/work/work-05.jpg"],
    kind: "roadside",
    services: ["street-housing-estate-grass-cutting", "roadside-riverside-shopfront-grass-cutting", "hedge-shrub-trimming"],
    en: {
      title: "Roadside and street jobs",
      seoTitle: "Roadside & Street Grass Cutting: Our Work | Klang Valley",
      seoDescription: "Real photos of roadside and street hedge and grass work by our team in the Klang Valley.",
      lead: "Photos from roadside and street jobs by our team. Each caption says only what is visible in the photo.",
    },
    ms: {
      title: "Kerja tepi jalan dan jalan raya",
      seoTitle: "Potong Rumput Tepi Jalan & Jalan Raya: Hasil Kerja Kami",
      seoDescription: "Gambar sebenar kerja pagar dan rumput di tepi jalan dan jalan raya oleh pasukan kami di Klang Valley.",
      lead: "Gambar daripada kerja tepi jalan dan jalan raya oleh pasukan kami. Setiap keterangan hanya menyatakan apa yang kelihatan dalam gambar.",
    },
  },
  {
    slug: "open-grass-and-fields",
    images: ["/images/jobs/mowing-and-brush-cutting-beside-fence-malaysia.webp", "/images/jobs/leaf-blowing-after-grass-cutting-home-compound-malaysia.webp"],
    kind: "field",
    services: ["lawn-mowing-edging", "overgrown-grass-clearing", "leaf-blowing-cleaning"],
    en: {
      title: "Lawn, yard and open-grass jobs",
      seoTitle: "Lawn & Open Grass Cutting: Our Work | Klang Valley",
      seoDescription: "Real photos of lawn mowing, brush cutting and leaf blowing on lawns, yards and open grass by our team in the Klang Valley.",
      lead: "Photos from lawn, yard and open-grass jobs by our team. Each caption says only what is visible in the photo.",
    },
    ms: {
      title: "Kerja laman, halaman dan rumput terbuka",
      seoTitle: "Potong Rumput Laman & Padang: Hasil Kerja Kami | Klang Valley",
      seoDescription: "Gambar sebenar kerja memotong rumput, mesin sisir dan tiup daun di laman, halaman dan rumput terbuka oleh pasukan kami di Klang Valley.",
      lead: "Gambar daripada kerja laman, halaman dan rumput terbuka oleh pasukan kami. Setiap keterangan hanya menyatakan apa yang kelihatan dalam gambar.",
    },
  },
];

export function getProjectCategory(slug: string) {
  return projectCategories.find((c) => c.slug === slug);
}
