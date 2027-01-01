import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site, localeTag } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { blogPosts, blogCopy } from "@/config/blog";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata(lang, "/blog", blogCopy[lang].title, blogCopy[lang].intro);
}

export default async function BlogIndex({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const c = blogCopy[lang];
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

  const listLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${site.url}/${lang}/blog#blog`,
    url: `${site.url}/${lang}/blog`,
    name: c.title,
    inLanguage: localeTag[lang],
    publisher: { "@id": `${site.url}/#business` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p[lang].title,
      url: `${site.url}/${lang}/blog/${p.slug}`,
      datePublished: p.date,
    })),
  };

  return (
    <>
      <JsonLd data={listLd} />
      <PageHeader lang={lang} title={c.title} intro={c.intro} crumb={c.crumb} path="/blog" />
      <section className="mx-auto max-w-[120rem] px-5 py-10 md:px-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white">
                <div className="relative aspect-[3/2] bg-sage">
                  <Image src={p.image} alt={p.imageAlt[lang]} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-body">
                    <time dateTime={p.date}>{new Date(p.date).toLocaleDateString(localeTag[lang], { day: "numeric", month: "long", year: "numeric" })}</time>
                  </p>
                  <h2 className="mt-2 text-lg font-semibold leading-snug text-forest">
                    <Link href={`/${lang}/blog/${p.slug}`} className="underline-offset-4 hover:underline">{p[lang].title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-body">{p[lang].answer}</p>
                  <Link href={`/${lang}/blog/${p.slug}`} className="mt-auto inline-flex min-h-11 items-center pt-3 font-semibold text-forest-deep underline-offset-4 hover:underline">
                    {c.readMore} →
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
