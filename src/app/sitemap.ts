import type { MetadataRoute } from "next";
import { jobs } from "@/config/jobs";
import { site, localeTag } from "@/config/site";

const jobImages = jobs.flatMap((j) => [j.before.src, j.after.src]).map((src) => `${site.url}${src}`);

const paths = ["", "/about", "/services", "/plans", "/contact", "/projects", "/service-areas", "/faq", "/quote", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return site.locales.flatMap((lang) =>
    paths.map((path) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      ...(path === "/projects" ? { images: jobImages } : {}),
      priority: path === "" ? 1 : path === "/quote" ? 0.8 : 0.7,
      alternates: {
        languages: Object.fromEntries(site.locales.map((l) => [localeTag[l], `${site.url}/${l}${path}`])),
      },
    })),
  );
}
