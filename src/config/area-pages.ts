// Pages for the four areas we serve (/[lang]/service-areas/[slug]).
//
// Honest limit: every statement is about the service, not about the neighbourhood. No
// local landmarks, travel times, job counts or reviews are claimed, because none are
// confirmed. Add real local details here (a confirmed job, a street, a photo) when you
// have them; the page then gets stronger without any other change.

import type { Locale } from "@/config/site";

export type AreaPage = {
  slug: string;
  name: string;
  /** Header photo and a before/after pair, all from /public/images/jobs. Each area uses different photos. */
  hero: string;
  before: string;
  after: string;
  /** Three service-page slugs this area page highlights. */
  featured: [string, string, string];
};

const J = "/images/jobs/";

export const areaPages: AreaPage[] = [
  { slug: "petaling-jaya", name: "Petaling Jaya", hero: `${J}front-yard-lawn-after-grass-cutting-malaysia.webp`, before: `${J}overgrown-house-side-yard-before-clearing-malaysia.webp`, after: `${J}house-side-yard-after-clearing-malaysia.webp`, featured: ["home-garden-grass-cutting", "hedge-shrub-trimming", "recurring-grass-maintenance"] },
  { slug: "shah-alam", name: "Shah Alam", hero: `${J}lawn-beside-drain-after-grass-cutting-malaysia.webp`, before: `${J}overgrown-roadside-lawn-before-grass-cutting-malaysia.webp`, after: `${J}roadside-lawn-after-grass-cutting-malaysia-tidy.webp`, featured: ["street-housing-estate-grass-cutting", "drain-ditch-canal-clearing", "roadside-riverside-shopfront-grass-cutting"] },
  { slug: "puchong", name: "Puchong", hero: `${J}compound-after-clearing-malaysia.webp`, before: `${J}overgrown-vacant-lot-before-clearing-malaysia.webp`, after: `${J}vacant-lot-after-clearing-malaysia.webp`, featured: ["overgrown-grass-clearing", "outdoor-area-cleaning", "recurring-grass-maintenance"] },
  { slug: "subang-jaya", name: "Subang Jaya", hero: `${J}leaf-blowing-after-grass-cutting-home-compound-malaysia.webp`, before: `${J}overgrown-backyard-before-grass-cutting-malaysia.webp`, after: `${J}backyard-after-grass-cutting-and-clearing-malaysia-tidy.webp`, featured: ["lawn-mowing-edging", "leaf-blowing-cleaning", "hedge-shrub-trimming"] },
];

// Area-specific copy. Statements about the area are general, well-known facts (what kind of place it is);
// nothing here claims past jobs, travel times, reviews or customers in that area.
type Extra = {
  seoTitle: string; seoDescription: string; lead: string;
  aboutTitle: string; about: string[]; props: string[];
  reasons: [string, string, string];
  faq: { q: string; a: string };
};

const extra: Record<string, Record<Locale, Extra>> = {
  "petaling-jaya": {
    ms: {
      seoTitle: "Potong Rumput Petaling Jaya | Rumah, Tanah Kosong",
      seoDescription: "Potong rumput dan pangkas pagar untuk rumah teres, banglo dan tanah kosong di Petaling Jaya. Hantar lokasi dan gambar di WhatsApp untuk sebut harga.",
      lead: "Perkhidmatan potong rumput di Petaling Jaya untuk laman rumah, tanah kosong dan premis perniagaan kecil. Hantar lokasi dan gambar, kami sebut harga sebelum kerja bermula.",
      aboutTitle: "Potong rumput dan jaga laman di Petaling Jaya",
      about: [
        "Petaling Jaya ialah bandar yang sudah lama wujud di Selangor, dengan banyak kawasan rumah teres dan banglo yang mempunyai laman depan, belakang dan tepi pagar. Rumput di laman seperti ini cepat tinggi, terutama selepas hujan.",
        "Kami boleh memotong rumput, mengemas tepi dan memangkas pagar atau pokok renek. Jika anda mahu laman sentiasa kemas, lawatan berkala mingguan, dua minggu sekali atau bulanan boleh dipersetujui sebelum lawatan pertama.",
      ],
      props: ["Laman rumah teres dan banglo", "Tanah kosong yang jarang dijaga", "Kedai dan pejabat kecil dengan kawasan hijau"],
      reasons: ["Sesuai untuk laman depan dan belakang rumah yang perlu dipotong dengan kemas.", "Untuk pagar hidup dan pokok renek yang sudah tumbuh melebihi ketinggian yang dikehendaki.", "Pilihan untuk pemilik yang tidak mahu menguruskan jadual potong rumput setiap kali."],
      faq: { q: "Adakah anda memotong laman rumah teres dan banglo di Petaling Jaya?", a: "Ya. Laman depan, belakang dan tepi pagar boleh dipotong. Hantar beberapa gambar dan lokasi anda, kemudian kami sahkan skop dan harga sebelum tarikh dipersetujui." },
    },
    en: {
      seoTitle: "Grass Cutting Petaling Jaya | Homes & Vacant Lots",
      seoDescription: "Grass cutting and hedge trimming for terrace houses, bungalows and vacant lots in Petaling Jaya. Send your location and photos on WhatsApp for a quote.",
      lead: "Grass cutting in Petaling Jaya for home lawns, vacant lots and small business premises. Send your location and photos and we quote before any work starts.",
      aboutTitle: "Grass cutting and lawn care in Petaling Jaya",
      about: [
        "Petaling Jaya is an established Selangor city with many terrace and bungalow neighbourhoods, where front yards, back yards and fence lines need regular cutting. Grass in gardens like these grows back quickly, especially after rain.",
        "We can cut the grass, tidy the edges and trim hedges or shrubs. If you want the lawn kept neat, a weekly, fortnightly or monthly schedule can be agreed before the first visit.",
      ],
      props: ["Terrace and bungalow gardens", "Vacant lots that are rarely maintained", "Small shops and offices with green areas"],
      reasons: ["Suited to front and back lawns that need a neat, even cut.", "For hedges and shrubs that have grown beyond the height you want.", "For owners who do not want to arrange a new visit every time."],
      faq: { q: "Do you cut the grass at terrace houses and bungalows in Petaling Jaya?", a: "Yes. Front, back and fence-line lawns can be cut. Send a few photos and your location, and we confirm the scope and price before a date is agreed." },
    },
  },
  "shah-alam": {
    ms: {
      seoTitle: "Potong Rumput Shah Alam | Tepi Jalan, Parit, Taman",
      seoDescription: "Potong rumput di Shah Alam: tepi jalan, kawasan perumahan, tepi parit dan premis perniagaan. Minta sebut harga melalui WhatsApp dengan gambar kawasan.",
      lead: "Potong rumput di Shah Alam untuk kawasan perumahan, tepi jalan, tepi parit dan premis perniagaan. Hantar lokasi dan gambar untuk mendapatkan sebut harga.",
      aboutTitle: "Potong rumput dan bersihkan kawasan di Shah Alam",
      about: [
        "Shah Alam ialah ibu negeri Selangor dan dibahagikan kepada banyak seksyen yang merangkumi kawasan perumahan, zon perniagaan dan kawasan perindustrian. Kawasan seperti ini biasanya mempunyai jalur rumput panjang di tepi jalan, tepi parit dan sekeliling bangunan.",
        "Kami menawarkan potong rumput untuk kawasan perumahan dan jalan, serta pembersihan parit dan saluran. Skop kerja disahkan selepas kami melihat gambar atau tapak, supaya anda tahu apa yang termasuk sebelum bersetuju.",
      ],
      props: ["Kawasan perumahan dan jalan taman", "Tepi parit, saluran dan tebing", "Premis perniagaan dan kedai"],
      reasons: ["Untuk jalan dan kawasan perumahan yang mempunyai jalur rumput panjang.", "Apabila parit atau saluran dipenuhi rumput dan semak, skop disahkan selepas kami melihat gambar.", "Untuk tepi jalan, tebing sungai dan hadapan kedai yang perlu dikemaskan."],
      faq: { q: "Boleh saya minta pembersihan parit atau tepi saluran di Shah Alam?", a: "Boleh. Pembersihan parit dan saluran ada dalam senarai perkhidmatan kami. Hantar gambar dan lokasi, dan kami sahkan apa yang boleh dilakukan serta harganya." },
    },
    en: {
      seoTitle: "Grass Cutting Shah Alam | Roadsides, Drains, Estates",
      seoDescription: "Grass cutting in Shah Alam for housing estates, roadsides, drain edges and business premises. Request a quote on WhatsApp with photos of the area.",
      lead: "Grass cutting in Shah Alam for housing estates, roadsides, drain edges and business premises. Send your location and photos to get a quote.",
      aboutTitle: "Grass cutting and area cleaning in Shah Alam",
      about: [
        "Shah Alam is the capital of Selangor and is laid out in numbered sections that mix housing, business and industrial zones. Areas like these often have long strips of grass along roads, drains and around buildings.",
        "We offer grass cutting for housing areas and streets, as well as drain and ditch clearing. The scope is confirmed after we see photos or the site, so you know what is included before you agree.",
      ],
      props: ["Housing estates and neighbourhood streets", "Drain edges, ditches and embankments", "Business premises and shop fronts"],
      reasons: ["For streets and housing areas with long strips of grass to keep tidy.", "When drains or ditches are overgrown, we confirm the scope after seeing photos.", "For roadsides, riverbanks and shop fronts that need tidying."],
      faq: { q: "Can I ask for drain or ditch clearing in Shah Alam?", a: "Yes. Drain and ditch clearing is part of the services we list. Send photos and your location, and we confirm what can be done and the price." },
    },
  },
  puchong: {
    ms: {
      seoTitle: "Potong Rumput Puchong | Tanah Kosong & Rumput Tinggi",
      seoDescription: "Bersihkan rumput tinggi, tanah kosong dan kawasan luar di Puchong, serta potong rumput berkala. Hantar gambar dan lokasi di WhatsApp untuk sebut harga.",
      lead: "Perkhidmatan potong rumput dan pembersihan kawasan di Puchong, termasuk tanah kosong dan rumput yang sudah tinggi. Hantar gambar untuk sebut harga.",
      aboutTitle: "Potong rumput dan bersihkan tanah kosong di Puchong",
      about: [
        "Puchong ialah pekan kediaman yang pesat membangun, dengan banyak taman perumahan, deretan kedai dan kawasan perindustrian ringan. Tanah kosong dan lot yang menunggu pembangunan boleh dipenuhi lalang dan semak jika tidak dijaga.",
        "Kami boleh membersihkan rumput tinggi dan kawasan semak, kemudian mengemaskan kawasan luar. Jika kawasan itu perlu dikekalkan kemas, kami boleh mengatur lawatan berkala selepas pembersihan pertama.",
      ],
      props: ["Tanah kosong dan lot yang tidak dijaga", "Kawasan rumah dengan rumput yang sudah tinggi", "Deretan kedai dan premis perniagaan"],
      reasons: ["Untuk rumput dan lalang yang sudah tinggi sehingga laman sukar digunakan.", "Untuk kawasan luar yang perlu dikemas selepas rumput dipotong.", "Selepas pembersihan pertama, lawatan berkala memastikan kawasan kekal kemas."],
      faq: { q: "Boleh bersihkan tanah kosong yang rumputnya sudah tinggi di Puchong?", a: "Boleh. Hantar gambar dan lokasi tanah anda, dan kami sebut harga berdasarkan saiz kawasan dan ketinggian rumput. Kami sahkan skop sebelum kerja bermula." },
    },
    en: {
      seoTitle: "Grass Cutting Puchong | Vacant Lots & Tall Grass",
      seoDescription: "Overgrown grass, vacant lot and outdoor area clearing in Puchong, plus recurring grass cutting. Send photos and your location on WhatsApp for a quote.",
      lead: "Grass cutting and outdoor area cleaning in Puchong, including vacant lots and grass that has grown tall. Send photos to get a quote.",
      aboutTitle: "Grass cutting and vacant lot clearing in Puchong",
      about: [
        "Puchong is a fast-growing residential town with many housing estates, rows of shop lots and light industrial areas. Vacant lots and land waiting for development can fill with lalang and scrub when they are not maintained.",
        "We can clear tall grass and overgrown areas, then tidy the outdoor space. If the area needs to stay neat, we can set up recurring visits after the first clearing.",
      ],
      props: ["Vacant lots and land that is not maintained", "Home compounds with grass grown tall", "Shop lot rows and business premises"],
      reasons: ["For grass and lalang that has grown tall enough to make the area hard to use.", "For outdoor areas that need tidying once the grass is cut.", "After the first clearing, recurring visits keep the area neat."],
      faq: { q: "Can you clear a vacant lot with tall grass in Puchong?", a: "Yes. Send photos and the location of the land, and we quote based on the size of the area and the height of the grass. We confirm the scope before work starts." },
    },
  },
  "subang-jaya": {
    ms: {
      seoTitle: "Potong Rumput Subang Jaya | Laman, Daun, Pagar",
      seoDescription: "Potong rumput, tiup daun dan pangkas pagar di Subang Jaya, termasuk USJ dan SS. Hantar gambar laman anda di WhatsApp untuk mendapatkan sebut harga.",
      lead: "Potong rumput, bersihkan daun dan pangkas pagar di Subang Jaya untuk laman rumah dan kawasan komersial kecil. Hantar gambar untuk sebut harga.",
      aboutTitle: "Potong rumput dan kemas laman di Subang Jaya",
      about: [
        "Subang Jaya ialah bandar kediaman yang merangkumi kejiranan seperti USJ dan seksyen SS, dengan banyak rumah berlaman dan kawasan berpagar. Pokok dan pagar hidup di kawasan seperti ini menggugurkan daun yang perlu dibersihkan selain rumput yang perlu dipotong.",
        "Kami memotong rumput dan mengemas tepi, meniup serta mengumpul daun, dan memangkas pagar atau pokok renek. Anda boleh meminta satu perkhidmatan sahaja atau gabungan, dan kami sebut harga selepas melihat gambar.",
      ],
      props: ["Rumah berlaman di kejiranan USJ dan SS", "Laman dengan pagar hidup dan pokok renek", "Kawasan komersial kecil yang perlu dikemas"],
      reasons: ["Untuk laman yang perlu dipotong sekata dengan tepi yang kemas.", "Apabila daun gugur memenuhi laman, lorong dan sekeliling rumah.", "Untuk pagar hidup dan pokok renek yang perlu dipangkas supaya laman nampak kemas."],
      faq: { q: "Boleh daun gugur dan sampah laman dibersihkan di Subang Jaya?", a: "Boleh. Kami menawarkan tiupan daun serta pengumpulan daun. Hantar gambar dan lokasi anda, dan kami sahkan apa yang termasuk sebelum bersetuju." },
    },
    en: {
      seoTitle: "Grass Cutting Subang Jaya | Lawns, Leaves, Hedges",
      seoDescription: "Grass cutting, leaf blowing and hedge trimming in Subang Jaya, including USJ and SS neighbourhoods. Send photos of your garden on WhatsApp for a quote.",
      lead: "Grass cutting, leaf clearing and hedge trimming in Subang Jaya for home gardens and small commercial areas. Send photos to get a quote.",
      aboutTitle: "Grass cutting and garden tidying in Subang Jaya",
      about: [
        "Subang Jaya is a residential city that includes neighbourhoods such as USJ and the SS sections, with many homes that have gardens and fenced yards. Trees and hedges in areas like these drop leaves that need clearing as well as grass that needs cutting.",
        "We cut grass and tidy edges, blow and gather leaves, and trim hedges or shrubs. You can ask for one service or a combination, and we quote after seeing your photos.",
      ],
      props: ["Homes with gardens in USJ and SS neighbourhoods", "Gardens with hedges and shrubs", "Small commercial areas that need tidying"],
      reasons: ["For lawns that need an even cut and neat edges.", "When fallen leaves fill the lawn, paths and the area around the house.", "For hedges and shrubs that need trimming to keep the garden tidy."],
      faq: { q: "Can you clear fallen leaves and garden debris in Subang Jaya?", a: "Yes. We offer leaf blowing and leaf gathering. Send photos and your location, and we confirm what is included before you agree." },
    },
  },
};

export function areaExtra(lang: Locale, slug: string): Extra | undefined {
  return extra[slug]?.[lang];
}

export function getAreaPage(slug: string) {
  return areaPages.find((a) => a.slug === slug);
}

export function areaCopy(lang: Locale, name: string, slug?: string) {
  const base = areaCopyBase(lang, name);
  const x = slug ? areaExtra(lang, slug) : undefined;
  if (!x) return base;
  return { ...base, seoTitle: x.seoTitle, seoDescription: x.seoDescription, lead: x.lead, faqs: [...base.faqs, x.faq] };
}

function areaCopyBase(lang: Locale, name: string) {
  if (lang === "ms") {
    return {
      seoTitle: `Perkhidmatan Potong Rumput di ${name} | Malaysia Grass Cutting`,
      seoDescription: `Potong rumput, pembersihan rumput tinggi dan penyelenggaraan berkala di ${name}, Selangor. Hantar lokasi dan gambar untuk sebut harga.`,
      title: `Potong rumput di ${name}`,
      lead: `Kami melayani ${name} di Klang Valley, Selangor untuk potong rumput, pembersihan rumput tinggi, pangkas pagar dan penyelenggaraan berkala. Harga disebut selepas kami melihat gambar atau tapak anda.`,
      servicesTitle: `Perkhidmatan yang boleh anda minta di ${name}`,
      servicesIntro: "Pilih perkhidmatan untuk melihat apa yang termasuk dan apa yang tidak.",
      howTitle: "Cara mendapatkan sebut harga",
      howBody: `Hantar lokasi di ${name} dan beberapa gambar melalui WhatsApp atau borang sebut harga. Kami sahkan skop, menghantar sebut harga dan bersetuju tentang tarikh sebelum sebarang kerja bermula.`,
      otherTitle: "Kawasan lain yang kami layani",
      faqTitle: `Soalan lazim tentang ${name}`,
      faqs: [
        { q: `Adakah anda melayani ${name}?`, a: `Ya, ${name} ialah salah satu kawasan yang kami layani sekarang. Jika lokasi anda berhampiran tetapi tidak disenaraikan, mesej kami dan kami akan beritahu sama ada kami boleh membantu.` },
        { q: `Berapa kos potong rumput di ${name}?`, a: "Kami tidak menerbitkan harga tetap. Harga bergantung pada saiz kawasan, ketinggian rumput dan kekerapan lawatan, dan kami sebut harga selepas melihat gambar atau tapak." },
        { q: `Boleh saya tempah lawatan berkala di ${name}?`, a: "Boleh. Lawatan mingguan, dua minggu sekali atau bulanan tersedia, dan kekerapan serta harga dipersetujui sebelum lawatan pertama." },
      ],
      allAreas: "Semua kawasan perkhidmatan",
      breadcrumbAreas: "Kawasan perkhidmatan",
      waMessage: (n: string) => `Hai, saya mahu sebut harga untuk potong rumput di ${n}. Lokasi saya: `,
    };
  }
  return {
    seoTitle: `Grass Cutting in ${name} | Malaysia Grass Cutting`,
    seoDescription: `Grass cutting, overgrown grass clearing and recurring maintenance in ${name}, Selangor. Send your location and photos to get a quote.`,
    title: `Grass cutting in ${name}`,
    lead: `We serve ${name} in the Klang Valley, Selangor for grass cutting, overgrown grass clearing, hedge trimming and recurring maintenance. Prices are quoted after we see your photos or the site.`,
    servicesTitle: `Services you can request in ${name}`,
    servicesIntro: "Open a service to see what is included and what is not.",
    howTitle: "How to get a quote",
    howBody: `Send your location in ${name} and a few photos by WhatsApp or the quote form. We confirm the scope, send a quotation and agree a date before any work starts.`,
    otherTitle: "Other areas we serve",
    faqTitle: `Questions about ${name}`,
    faqs: [
      { q: `Do you serve ${name}?`, a: `Yes, ${name} is one of the areas we currently serve. If your location is nearby but not listed, message us and we will tell you whether we can help.` },
      { q: `How much does grass cutting cost in ${name}?`, a: "We do not publish fixed prices. The price depends on the size of the area, how long the grass is and how often you need visits, and we quote after seeing your photos or the site." },
      { q: `Can I book recurring visits in ${name}?`, a: "Yes. Weekly, fortnightly or monthly visits are available, and the frequency and price are agreed before the first visit." },
    ],
    allAreas: "All service areas",
    breadcrumbAreas: "Service areas",
    waMessage: (n: string) => `Hi, I would like a quote for grass cutting in ${n}. My location is `,
  };
}
