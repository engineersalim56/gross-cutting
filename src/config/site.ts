// Business facts live here. Values come from environment variables so that
// nothing unverified is published. Leave a value empty to hide that element.
export const site = {
  name: "Malaysia Grass Cutting & Cleaning",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+92 344 5186406",
  // Temporary: the same number is used for calls and WhatsApp until the Malaysian number is ready.
  // Replace both with NEXT_PUBLIC_PHONE / NEXT_PUBLIC_WHATSAPP (digits only, country code first, e.g. 60123456789).
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "923445186406",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "salimoffical526@gmail.com",
  // Service area: confirm with the owner before launch.
  areas: ["Petaling Jaya", "Shah Alam", "Puchong", "Subang Jaya"],
  areaRegion: "Klang Valley, Selangor",
  country: "MY",
  locales: ["en", "ms"] as const,
  defaultLocale: "ms",
} as const;

// Language-region tags: the site targets Malaysia only.
export const localeTag = { en: "en-MY", ms: "ms-MY" } as const;

export type Locale = (typeof site.locales)[number];

export function isLocale(value: string): value is Locale {
  return (site.locales as readonly string[]).includes(value);
}

export function whatsappLink(message: string) {
  if (!site.whatsapp) return "";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** tel: link for the displayed phone number, or "" when none is set. */
export function phoneHref() {
  const digits = site.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}
