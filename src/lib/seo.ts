import type { Metadata } from "next";
import { site, type Locale } from "@/config/site";

// Per-page metadata with canonical and hreflang alternates for both locales.
export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { en: `/en${path}`, ms: `/ms${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: site.name,
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      type: "website",
    },
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: item.url })),
  };
}
