import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const paths = ["", "/about", "/services", "/plans", "/contact", "/our-work", "/service-areas", "/faq", "/quote", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return site.locales.flatMap((lang) =>
    paths.map((path) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/quote" ? 0.8 : 0.7,
      alternates: {
        languages: Object.fromEntries(site.locales.map((l) => [l, `${site.url}/${l}${path}`])),
      },
    })),
  );
}
