import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, site, localeTag } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { pageMetadata, breadcrumbLd } from "@/lib/seo";
import { blogPosts, getBlogPost, blogCopy } from "@/config/blog";
import { servicePages } from "@/config/service-pages";
import { areaPages } from "@/config/area-pages";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return site.locales.flatMap((lang) => blogPosts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = getBlogPost(slug);
  if (!isLocale(lang) || !post) return {};
  const meta = pageMetadata(lang, `/blog/${slug}`, post[lang].seoTitle, post[lang].seoDescription);
  return {
    ...meta,
    openGraph: {
      type: "article",
      title: post[lang].seoTitle,
      description: post[lang].seoDescription,
      url: `/${lang}/blog/${slug}`,
      siteName: site.name,
      locale: lang === "ms" ? "ms_MY" : "en_MY",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: post.image, alt: post.imageAlt[lang] }],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { lang, slug } = await params;
  const post = getBlogPost(slug);
  if (!isLocale(lang) || !post) notFound();
  const d = getDictionary(lang);
  const c = blogCopy[lang];
  const p = post[lang];
  const url = `${site.url}/${lang}/blog/${slug}`;
  const fmt = (iso: string) => new Date(iso).toLocaleDateString(localeTag[lang], { day: "numeric", month: "long", year: "numeric" });
  const services = post.services
    .map((s) => servicePages.find((x) => x.slug === s))
    .filter((x): x is (typeof servicePages)[number] => Boolean(x));
  const others = blogPosts.filter((x) => x.slug !== slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: p.title,
    description: p.seoDescription,
    image: `${site.url}${post.image}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: localeTag[lang],
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": `${site.url}/#business` },
    about: services.map((s) => ({ "@id": `${site.url}/${lang}/services/${s.slug}#service` })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: d.breadcrumbHome, url: `${site.url}/${lang}` },
          { name: c.crumb, url: `${site.url}/${lang}/blog` },
          { name: p.title, url },
        ])}
      />
      <JsonLd data={articleLd} />
      <JsonLd data={faqLd} />

      <article className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-body">
          <Link href={`/${lang}`} className="underline-offset-4 hover:underline">{d.breadcrumbHome}</Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/${lang}/blog`} className="underline-offset-4 hover:underline">{c.crumb}</Link>
        </nav>
        <h1 className="mt-4 text-[clamp(1.9rem,1.4rem+2vw,2.8rem)] font-bold leading-tight text-forest">{p.title}</h1>
        <p className="mt-3 text-sm text-body">
          {c.author} · {c.published} <time dateTime={post.date}>{fmt(post.date)}</time>
          {post.updated && post.updated !== post.date && (
            <> · {c.updated} <time dateTime={post.updated}>{fmt(post.updated)}</time></>
          )}
        </p>

        <div className="mt-6 rounded-2xl border border-forest/20 bg-sage/60 p-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-forest-deep">{c.shortAnswer}</p>
          <p className="mt-2 text-lg text-charcoal">{p.answer}</p>
        </div>

        <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-2xl bg-sage">
          <Image src={post.image} alt={post.imageAlt[lang]} fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>

        {p.sections.map((s) => (
          <section key={s.h2} className="mt-10">
            <h2 className="text-2xl font-bold text-forest">{s.h2}</h2>
            {s.paras.map((para) => (
              <p key={para} className="mt-3 text-body">{para}</p>
            ))}
            {s.bullets && (
              <ul className="mt-4 grid gap-2 text-body">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2"><span aria-hidden="true" className="text-forest-deep">✓</span>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-forest">{c.faqTitle}</h2>
          <dl className="mt-4 grid gap-5">
            {p.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-charcoal">{f.q}</dt>
                <dd className="mt-1 text-body">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-bold text-forest">{c.servicesTitle}</h2>
          <ul className="mt-3 grid gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/${lang}/services/${s.slug}`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">
                  {d.services.items[s.index].name} →
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-body">
            {c.areasTitle}{" "}
            {areaPages.map((a, i) => (
              <span key={a.slug}>
                <Link href={`/${lang}/service-areas/${a.slug}`} className="font-semibold text-forest-deep underline-offset-4 hover:underline">{a.name}</Link>
                {i < areaPages.length - 2 ? ", " : i === areaPages.length - 2 ? (lang === "ms" ? " dan " : " and ") : "."}
              </span>
            ))}
          </p>
        </section>

        {others.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-forest">{c.more}</h2>
            <ul className="mt-3 grid gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${lang}/blog/${o.slug}`} className="text-forest-deep underline-offset-4 hover:underline">{o[lang].title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <CtaBand lang={lang} d={d} />
    </>
  );
}
