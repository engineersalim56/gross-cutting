import type { MetadataRoute } from "next";
import { getJobs, getProjects } from "@/lib/content-server";
import { site, localeTag } from "@/config/site";
import { serviceSlugs } from "@/config/service-pages";
import { areaPages } from "@/config/area-pages";
import { projectCategories } from "@/config/project-categories";
import { blogSlugs } from "@/config/blog";

const paths = ["", "/about", "/services", ...serviceSlugs.map((s) => `/services/${s}`), "/plans", "/contact", "/projects", ...projectCategories.map((c) => `/projects/${c.slug}`), "/service-areas", ...areaPages.map((a) => `/service-areas/${a.slug}`), "/faq", "/blog", ...blogSlugs.map((s) => `/blog/${s}`), "/quote", "/privacy"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);
  // Before/after photos, plus photos added in the admin (hard-coded work photos stay out, as before).
  const photos = [
    ...jobs.flatMap((j) => [j.before.src, j.after.src]),
    ...projects.filter((p) => p.id && !p.video && p.image).map((p) => p.image),
  ];
  const images = photos.map((src) => `${site.url}${src}`);
  return site.locales.flatMap((lang) =>
    paths.map((path) => ({
      url: `${site.url}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      ...(path === "/projects" ? { images } : {}),
      priority: path === "" ? 1 : path === "/quote" ? 0.8 : path.startsWith("/services/") || path.startsWith("/projects/") || path.startsWith("/service-areas/") || path.startsWith("/blog/") ? 0.6 : 0.7,
      alternates: {
        languages: Object.fromEntries(site.locales.map((l) => [localeTag[l], `${site.url}/${l}${path}`])),
      },
    })),
  );
}
