import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { isLocale, site, type Locale } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd, localBusinessLd } from "@/lib/seo";
import { projectCategories, getProjectCategory } from "@/config/project-categories";
import { projects as seedProjects, type Project } from "@/config/projects";
import { servicePages } from "@/config/service-pages";
import { getProjects } from "@/lib/content-server";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { RelatedServices } from "@/components/RelatedServices";
import { ProjectsGallery } from "@/components/ProjectsGallery";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return site.locales.flatMap((lang) => projectCategories.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const cat = getProjectCategory(slug);
  if (!isLocale(lang) || !cat) return {};
  return pageMetadata(lang, `/projects/${slug}`, cat[lang].seoTitle, cat[lang].seoDescription);
}

function Photos({ lang, kind, projects }: { lang: Locale; kind: Project["kind"]; projects: Project[] }) {
  const d = getDictionary(lang);
  const ms = lang === "ms";
  const list = projects.filter((p) => p.kind === kind);
  return (
    <section className="mx-auto max-w-[120rem] px-5 py-8 md:px-20">
      <h2 className="mb-6 text-2xl font-bold text-forest">{ms ? `Gambar kerja (${list.length})` : `Job photos (${list.length})`}</h2>
      <ProjectsGallery lang={lang} alt={d.work.alt} all={ms ? "Semua" : "All"} close={ms ? "Tutup" : "Close"} projects={list} hideFilter />
    </section>
  );
}

async function LivePhotos({ lang, kind }: { lang: Locale; kind: Project["kind"] }) {
  return <Photos lang={lang} kind={kind} projects={await getProjects()} />;
}

export default async function ProjectCategoryPage({ params }: Props) {
  const { lang, slug } = await params;
  const cat = getProjectCategory(slug);
  if (!isLocale(lang) || !cat) notFound();
  const d = getDictionary(lang);
  const ms = lang === "ms";
  const c = cat[lang];

  const related = cat.services.map((s) => servicePages.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: d.breadcrumbHome, url: `${site.url}/${lang}` },
          { name: d.workPage.title, url: `${site.url}/${lang}/projects` },
          { name: c.title, url: `${site.url}/${lang}/projects/${slug}` },
        ])}
      />
      <JsonLd data={localBusinessLd(lang)} />
      <PageHeader lang={lang} title={c.title} intro={c.lead} crumb={c.title} image={cat.images[0]} imageAlt={c.title} slides={cat.images.map((src, k) => ({ src, alt: `${c.title} (${k + 1})` }))} />

      <Suspense fallback={<Photos lang={lang} kind={cat.kind} projects={seedProjects} />}>
        <LivePhotos lang={lang} kind={cat.kind} />
      </Suspense>

      <RelatedServices
        lang={lang}
        title={ms ? "Perkhidmatan berkaitan" : "Related services"}
        intro={ms ? "Perkhidmatan yang berkaitan dengan jenis kerja di atas." : "Services that go with the kind of work shown above."}
        items={related.map((p) => ({ slug: p.slug, name: d.services.items[p.index].name, body: d.services.items[p.index].body }))}
        allProjectsHref={`/${lang}/projects`}
        allProjectsLabel={ms ? "Semua projek" : "All projects"}
        chips={projectCategories.filter((x) => x.slug !== slug).map((x) => ({ href: `/${lang}/projects/${x.slug}`, label: x[lang].title }))}
      />

      <CtaBand lang={lang} d={d} />
    </>
  );
}
