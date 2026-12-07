import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { BeforeAfterGrid } from "@/components/BeforeAfter";
import { JsonLd } from "@/components/JsonLd";
import { JOB_PHOTO_SIZE, jobs } from "@/config/jobs";
import { site } from "@/config/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMetadata(lang, "/projects", d.workPage.title, d.workPage.intro);
}

export default async function ProjectsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const ms = lang === "ms";
  const imagesLd = {
    "@context": "https://schema.org",
    "@graph": jobs.flatMap((job) =>
      (["before", "after"] as const).map((k) => ({
        "@type": "ImageObject",
        contentUrl: `${site.url}${job[k].src}`,
        url: `${site.url}${job[k].src}`,
        name: `${job.title[lang]} (${k === "before" ? (ms ? "sebelum" : "before") : ms ? "selepas" : "after"})`,
        description: job[k].alt[lang],
        width: JOB_PHOTO_SIZE,
        height: JOB_PHOTO_SIZE,
        encodingFormat: "image/webp",
        creditText: site.name,
        creator: { "@type": "Organization", name: site.name },
      })),
    ),
  };
  return (
    <>
      <JsonLd data={imagesLd} />
      <PageHeader lang={lang} title={d.workPage.title} intro={d.workPage.intro} crumb={d.workPage.title} path="/projects" />
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 pt-5">
        <h2 className="text-3xl font-bold text-forest">{ms ? "Sebelum dan selepas" : "Before and after"}</h2>
        <p className="mt-3 max-w-2xl text-body">
          {ms ? "Tiga kerja sebenar daripada pasukan kami, ditunjukkan seperti yang diambil." : "Three real jobs from our team, shown as taken."}
        </p>
        <div className="mt-8">
          <BeforeAfterGrid lang={lang} />
        </div>
      </section>
      <section className="mx-auto max-w-[120rem] px-5 md:px-20 py-5">
        <h2 className="mb-6 text-3xl font-bold text-forest">{ms ? "Lebih banyak kerja kami" : "More of our work"}</h2>
        <ProjectsGallery lang={lang} alt={d.work.alt} all={lang === "ms" ? "Semua" : "All"} close={lang === "ms" ? "Tutup" : "Close"} />
      </section>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
