import type { Metadata } from "next";
import Link from "next/link";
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
      <PageHeader lang={lang} title={c.title} intro={c.lead} crumb={c.title} />

      <Suspense fallback={<Photos lang={lang} kind={cat.kind} projects={seedProjects} />}>
        <LivePhotos lang={lang} kind={cat.kind} />
      </Suspense>

      <section className="bg-white">
        <div className="mx-auto max-w-[120rem] px-5 py-10 md:px-20">
          <h2 className="text-2xl font-bold text-forest">{ms ? "Perkhidmatan berkaitan" : "Related services"}</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/${lang}/services/${p.slug}`} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-border bg-warm px-4 py-3 font-medium text-charcoal transition hover:border-forest-deep/50 hover:bg-sage/50">
                  {d.services.items[p.index].name}
                  <span aria-hidden="true" className="text-forest-deep">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href={`/${lang}/projects`} className="inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
              {ms ? "Semua projek" : "All projects"} →
            </Link>
            {projectCategories.filter((x) => x.slug !== slug).map((x) => (
              <Link key={x.slug} href={`/${lang}/projects/${x.slug}`} className="inline-flex min-h-11 items-center font-semibold text-forest-deep underline-offset-4 hover:underline">
                {x[lang].title} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} d={d} />
    </>
  );
}
