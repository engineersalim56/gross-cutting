import type { Metadata } from "next";
import { site, localeTag, type Locale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { servicePages, getServicePage } from "@/config/service-pages";

// Hand-written search titles (about 60 characters) and descriptions (about 150 to 160).
// They replace the shorter on-page headings in <title> and meta description only.
const seoText: Record<Locale, Record<string, { title: string; description: string }>> = {
  en: {
    "": { title: "Grass Cutting Service Klang Valley | Malaysia Grass Cutting", description: "Grass cutting service in Petaling Jaya, Shah Alam, Puchong and Subang Jaya for homes, shops, offices and overgrown land. Free quote by WhatsApp." },
    "/about": { title: "About Us | Malaysia Grass Cutting & Cleaning", description: "Grass cutting and outdoor cleaning for Klang Valley homes, vacant lots and small businesses. Clear quotes, agreed schedules and a tidy finish every visit." },
    "/services": { title: "Grass Cutting Service & Cleaning | Klang Valley", description: "Lawn mowing, edging, overgrown grass and lalang clearing, vacant lot upkeep and recurring maintenance. See what is included, then request a quote." },
    "/plans": { title: "Grass Cutting Plans: Weekly, Monthly or One-time", description: "Choose a one-time cut or a weekly, fortnightly or monthly grass cutting plan. Build your own plan and send it to us for a quote by WhatsApp or form." },
    "/projects": { title: "Projects: Grass Cutting Work in Klang Valley", description: "See real photos of grass cutting, edging and outdoor cleaning work in the Klang Valley. Send us your location and a few photos to get a quote." },
    "/service-areas": { title: "Service Areas | Grass Cutting Klang Valley", description: "We cover Petaling Jaya, Shah Alam, Puchong and Subang Jaya. Not sure we reach you? Send your location and we will tell you honestly if we can help." },
    "/blog": { title: "Grass Cutting & Lawn Care Blog | Klang Valley", description: "Guides on how often to cut grass, what decides the price of grass cutting and how to clear overgrown land in Klang Valley, from the team that does the work." },
    "/faq": { title: "Grass Cutting FAQ: Cost, Frequency and Rain", description: "Answers to common questions about grass cutting cost, how often to cut, quotes from photos, overgrown lawns, rain delays and rescheduling." },
    "/quote": { title: "Request a Grass Cutting Quote | Klang Valley", description: "Send your location and a few photos to get a grass cutting quote for your lawn, compound or vacant lot. We reply on WhatsApp or by phone to confirm the scope." },
    "/contact": { title: "Contact Us | Malaysia Grass Cutting & Cleaning", description: "Contact us by WhatsApp or form with your location and photos of the area. We reply with a quotation or a few follow-up questions about the job." },
    "/privacy": { title: "Privacy Notice | Malaysia Grass Cutting", description: "What personal details you send us through the quote form, why we ask for them, and how we use and protect them." },
  },
  ms: {
    "": { title: "Servis Potong Rumput Klang Valley | Malaysia Grass Cutting", description: "Servis potong rumput di Petaling Jaya, Shah Alam, Puchong dan Subang Jaya untuk rumah, kedai, pejabat dan kawasan semak. Sebut harga percuma melalui WhatsApp." },
    "/about": { title: "Tentang Kami | Malaysia Grass Cutting & Cleaning", description: "Potong rumput dan pembersihan kawasan luar untuk rumah, tanah kosong dan perniagaan kecil di Klang Valley. Sebut harga jelas dan hasil yang kemas." },
    "/services": { title: "Servis Potong Rumput & Pembersihan | Klang Valley", description: "Potong rumput, kemas tepi, bersihkan kawasan semak dan lalang, tanah kosong dan pelan berulang. Lihat apa yang termasuk, kemudian minta sebut harga." },
    "/plans": { title: "Pelan Potong Rumput: Mingguan, Bulanan, Sekali", description: "Pilih sekali potong atau pelan mingguan, dua minggu atau bulanan. Bina pelan anda sendiri dan hantar kepada kami untuk sebut harga melalui WhatsApp." },
    "/projects": { title: "Projek Kami | Potong Rumput Klang Valley", description: "Lihat gambar sebenar kerja potong rumput, kemas tepi dan pembersihan kawasan luar di Klang Valley. Hantar lokasi anda untuk mendapatkan sebut harga." },
    "/service-areas": { title: "Kawasan Perkhidmatan | Potong Rumput Klang Valley", description: "Kami meliputi Petaling Jaya, Shah Alam, Puchong dan Subang Jaya. Tidak pasti kami sampai ke kawasan anda? Hantar lokasi dan kami jawab dengan jujur." },
    "/blog": { title: "Blog Potong Rumput & Penjagaan Laman | Klang Valley", description: "Panduan berapa kerap potong rumput, faktor harga potong rumput dan cara tebas rumput semak di Klang Valley, daripada pasukan yang buat kerjanya." },
    "/faq": { title: "Soalan Lazim Potong Rumput: Harga dan Kekerapan", description: "Jawapan kepada soalan lazim tentang kos potong rumput, kekerapan, sebut harga melalui gambar, laman semak, hujan dan penjadualan semula lawatan." },
    "/quote": { title: "Minta Sebut Harga Potong Rumput | Klang Valley", description: "Hantar lokasi dan beberapa gambar untuk mendapatkan sebut harga potong rumput bagi laman, kawasan rumah atau tanah kosong anda. Kami balas melalui WhatsApp atau telefon untuk sahkan skop kerja." },
    "/contact": { title: "Hubungi Kami | Malaysia Grass Cutting & Cleaning", description: "Hubungi kami melalui WhatsApp atau borang dengan lokasi dan gambar kawasan. Kami balas dengan sebut harga atau beberapa soalan susulan tentang kerja." },
    "/privacy": { title: "Notis Privasi | Malaysia Grass Cutting", description: "Maklumat peribadi yang anda hantar melalui borang sebut harga, sebab kami memintanya, dan cara kami menggunakan serta melindunginya." },
  },
};

const shareImageAlt = "Hedge trimmer and push mower on a neatly cut home lawn, Malaysia Grass Cutting & Cleaning in Klang Valley";

// Per-page metadata with canonical and hreflang alternates for both locales.
export function pageMetadata(lang: Locale, path: string, fallbackTitle: string, fallbackDescription: string): Metadata {
  const title = seoText[lang][path]?.title ?? fallbackTitle;
  const description = seoText[lang][path]?.description ?? fallbackDescription;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { "en-MY": `/en${path}`, "ms-MY": `/ms${path}`, "x-default": `/ms${path}` },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: site.name,
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      type: "website",
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: shareImageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.jpg"] },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}

// One business entity for the whole site. The @id and url are the same on every page and language,
// so search engines see a single business; only the description follows the page language.
export function localBusinessLd(lang: Locale) {
  const d = getDictionary(lang);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: d.meta.description,
    url: `${site.url}/${site.defaultLocale}`,
    image: `${site.url}/images/team/equipment-wide.jpg`,
    address: { "@type": "PostalAddress", addressRegion: "Selangor", addressCountry: site.country },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    areaServed: [
      ...site.areas.map((area) => ({ "@type": "City", name: area })),
      { "@type": "AdministrativeArea", name: site.areaRegion },
    ],
    knowsLanguage: ["en", "ms"],
    makesOffer: d.services.items.map((item, i) => {
      const page = servicePages.find((p) => p.index === i);
      return {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          ...(page ? { "@id": serviceId(lang, page.slug), url: `${site.url}/${lang}/services/${page.slug}` } : {}),
          name: item.name,
          description: item.body,
        },
      };
    }),
  };
}

// One Service entity per service page and language. The same @id is used on the service page
// and in the LocalBusiness `makesOffer` list, so each service is described once. No price,
// rating or offer terms are published because none are fixed: prices are quoted per job.
export function serviceId(lang: Locale, slug: string) {
  return `${site.url}/${lang}/services/${slug}#service`;
}

export function serviceLd(lang: Locale, slug: string) {
  const page = getServicePage(slug);
  if (!page) return null;
  const d = getDictionary(lang);
  const item = d.services.items[page.index];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(lang, slug),
    url: `${site.url}/${lang}/services/${slug}`,
    name: item.name,
    serviceType: item.name,
    description: page[lang].lead,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [
      ...site.areas.map((area) => ({ "@type": "City", name: area })),
      { "@type": "AdministrativeArea", name: site.areaRegion },
    ],
    inLanguage: localeTag[lang],
  };
}
