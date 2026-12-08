import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { BeforeAfterGrid } from "@/components/BeforeAfter";
import { JsonLd } from "@/components/JsonLd";
import { JOB_PHOTO_SIZE, jobs as seedJobs, type Job } from "@/config/jobs";
import { projects as seedProjects, type Project } from "@/config/projects";
import { getJobs, getProjects } from "@/lib/content-server";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { site } from "@/config/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/projects", d.workPage.title, d.workPage.intro);
}

function Sections({ lang, d, jobs, projects }: { lang: Locale; d: Dictionary; jobs: Job[]; projects: Project[] }) {
  const ms = lang === "ms";
  const intro =
    jobs.length === seedJobs.length
      ? ms ? "Tiga kerja sebenar daripada pasukan kami, ditunjukkan seperti yang diambil." : "Three real jobs from our team, shown as taken."
      : ms ? "Kerja sebenar daripada pasukan kami, ditunjukkan seperti yang diambil." : "Real jobs from our team, shown as taken.";
  const imagesLd = {
    "@context": "https://schema.org",
    "@graph": jobs.flatMap((job) =>
      (["before", "after"] as const).map((k) => ({
        "@type": "ImageObject",
        contentUrl: `${site.url}${job[k].src}`,
        url: `${site.url}${job[k].src}`,
        name: `${job.title[lang]} (${k === "before" ? (ms ? "sebelum" : "before") : ms ? "selepas" : "after"})`,
        description: job[k].alt[lang],
        width: job[k].width ?? JOB_PHOTO_SIZE,
        height: job[k].height ?? JOB_PHOTO_SIZE,
        encodingFormat: "image/webp",
        creditText: site.name,
        creator: { "@type": "Organization", name: site.name },
      })),
    ),
  };
  return (
    <>
      <JsonLd data={imagesLd} />
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 pt-5">
        <h2 className="text-3xl font-bold text-forest">{ms ? "Sebelum dan selepas" : "Before and after"}</h2>
        <p className="mt-3 max-w-2xl text-body">{intro}</p>
        <div className="mt-8">
          <BeforeAfterGrid lang={lang} jobs={jobs} />
        </div>
      </section>
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="mb-6 text-3xl font-bold text-forest">{ms ? "Lebih banyak kerja kami" : "More of our work"}</h2>
        <ProjectsGallery lang={lang} alt={d.work.alt} all={ms ? "Semua" : "All"} close={ms ? "Tutup" : "Close"} projects={projects} />
      </section>
    </>
  );
}

async function LiveSections({ lang, d }: { lang: Locale; d: Dictionary }) {
  const [jobs, projects] = await Promise.all([getJobs(), getProjects()]);
  return <Sections lang={lang} d={d} jobs={jobs} projects={projects} />;
}

export default async function ProjectsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHeader lang={lang} title={d.workPage.title} intro={d.workPage.intro} crumb={d.workPage.title} path="/projects" />
      {/* The fallback is the hard-coded content, so the first paint (and no-JS crawlers) already have it. */}
      <Suspense fallback={<Sections lang={lang} d={d} jobs={seedJobs} projects={seedProjects} />}>
        <LiveSections lang={lang} d={d} />
      </Suspense>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
