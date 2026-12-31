import type { Locale } from "@/config/site";
import { getJobs } from "@/lib/content-server";
import { BeforeAfterGrid } from "./BeforeAfter";

/** Newest before-and-after jobs (admin-added first), capped so the home page stays short. */
export async function LiveBeforeAfter({ lang, start = 0, limit = 6 }: { lang: Locale; start?: number; limit?: number }) {
  const jobs = await getJobs();
  return <BeforeAfterGrid lang={lang} jobs={jobs.slice(start, start + limit)} />;
}
