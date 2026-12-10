// Pages for the four areas we serve (/[lang]/service-areas/[slug]).
//
// Honest limit: every statement is about the service, not about the neighbourhood. No
// local landmarks, travel times, job counts or reviews are claimed, because none are
// confirmed. Add real local details here (a confirmed job, a street, a photo) when you
// have them; the page then gets stronger without any other change.

import type { Locale } from "@/config/site";

export type AreaPage = { slug: string; name: string };

export const areaPages: AreaPage[] = [
  { slug: "petaling-jaya", name: "Petaling Jaya" },
  { slug: "shah-alam", name: "Shah Alam" },
  { slug: "puchong", name: "Puchong" },
  { slug: "subang-jaya", name: "Subang Jaya" },
];

export function getAreaPage(slug: string) {
  return areaPages.find((a) => a.slug === slug);
}

export function areaCopy(lang: Locale, name: string) {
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
