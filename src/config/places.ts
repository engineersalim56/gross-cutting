// Types of property we cut and clean. This is a list of property types, not of
// towns (towns are in `site.areas`). Each group is shown as a card; scope and
// price for any property are agreed in the quote.
export type PlaceGroup = {
  title: { en: string; ms: string };
  items: { en: string[]; ms: string[] };
};

export const places: PlaceGroup[] = [
  {
    title: { en: "Homes", ms: "Rumah" },
    items: {
      en: ["Front yards and front lawns", "Side yards and side paths", "Back yards and back gardens", "Home compounds and fence lines"],
      ms: ["Halaman hadapan dan padang rumput depan", "Halaman dan laluan sisi", "Halaman dan taman belakang", "Kawasan rumah dan sepanjang pagar"],
    },
  },
  {
    title: { en: "Shops and offices", ms: "Kedai dan pejabat" },
    items: {
      en: ["Shop fronts, sides and back lanes", "Offices, small and large grounds", "Companies, factories and warehouses", "Petrol stations and commercial frontages"],
      ms: ["Hadapan, sisi dan lorong belakang kedai", "Kawasan pejabat, kecil dan besar", "Syarikat, kilang dan gudang", "Stesen minyak dan hadapan premis komersial"],
    },
  },
  {
    title: { en: "Schools and hospitals", ms: "Sekolah dan hospital" },
    items: {
      en: ["School grounds and compounds", "Hospital and clinic grounds", "Kindergartens and childcare centres", "Surau, mosque and community halls"],
      ms: ["Kawasan sekolah", "Kawasan hospital dan klinik", "Tadika dan pusat jagaan kanak-kanak", "Surau, masjid dan dewan komuniti"],
    },
  },
  {
    title: { en: "Play and sports grounds", ms: "Taman permainan dan padang sukan" },
    items: {
      en: ["Kids' playgrounds", "Sports fields and playing fields of any type", "Parks and open recreation areas", "Housing estate common areas"],
      ms: ["Taman permainan kanak-kanak", "Padang sukan dan padang permainan pelbagai jenis", "Taman dan kawasan rekreasi terbuka", "Kawasan bersama taman perumahan"],
    },
  },
  {
    title: { en: "Land and roadsides", ms: "Tanah dan tepi jalan" },
    items: {
      en: ["Vacant lots and overgrown land", "Roadsides and street edges", "Drains, ditches and canal sides", "Fish ponds and fish farms"],
      ms: ["Tanah kosong dan tanah semak", "Tepi jalan dan bahu jalan", "Longkang, parit dan tepi saliran", "Kolam ikan dan ladang ikan"],
    },
  },
  {
    title: { en: "Trees and hedges", ms: "Pokok dan pagar" },
    items: {
      en: ["Tree cutting and tree trimming", "Hedges and shrubs", "Leaf blowing and leaf collection", "Cut-grass and leaf clearing after the job"],
      ms: ["Potong dan pangkas pokok", "Pagar dan pokok renek", "Tiup dan kutip daun", "Bersihkan rumput dan daun selepas kerja"],
    },
  },
];

export const placesCopy = {
  en: {
    title: "Places we cut and clean",
    intro: "Homes, shops, offices, schools, hospitals, playgrounds and sports fields, front, side and back. Tell us what you have and we quote for the real scope.",
    note: "Not listed? Message us and we will tell you whether we can help.",
  },
  ms: {
    title: "Tempat yang kami potong dan bersihkan",
    intro: "Rumah, kedai, pejabat, sekolah, hospital, taman permainan dan padang sukan, bahagian hadapan, sisi dan belakang. Beritahu kami apa yang anda ada dan kami sebut harga mengikut skop sebenar.",
    note: "Tiada dalam senarai? Mesej kami dan kami akan beritahu sama ada kami boleh membantu.",
  },
} as const;
