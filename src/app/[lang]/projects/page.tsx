import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { ProjectsGallery } from "@/components/ProjectsGallery";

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
  return (
    <>
      <PageHeader lang={lang} title={d.workPage.title} intro={d.workPage.intro} crumb={d.workPage.title} path="/projects" />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <ProjectsGallery lang={lang} alt={d.work.alt} all={lang === "ms" ? "Semua" : "All"} close={lang === "ms" ? "Tutup" : "Close"} />
      </section>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
