import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(site.locales.map((l) => [l, `${site.url}/${l}`]));
  return site.locales.map((lang) => ({
    url: `${site.url}/${lang}`,
    changeFrequency: "monthly",
    priority: lang === site.defaultLocale ? 1 : 0.9,
    alternates: { languages },
  }));
}
