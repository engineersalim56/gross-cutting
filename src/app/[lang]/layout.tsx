import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import "@fontsource-variable/manrope";
import "@fontsource-variable/bricolage-grotesque";
import "../globals.css";
import { site, isLocale, localeTag } from "@/config/site";
import { getDictionary } from "@/dictionaries";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export function generateStaticParams() {
  return site.locales.map((lang) => ({ lang }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);

  return (
    <html lang={localeTag[lang]} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-lime focus:px-4 focus:py-2 focus:text-charcoal"
        >
          {lang === "ms" ? "Langkau ke kandungan" : "Skip to content"}
        </a>
        <SiteHeader lang={lang} d={d} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter lang={lang} d={d} />
        <FloatingWhatsApp lang={lang} number={site.whatsapp} label={d.whatsappCta} />
      </body>
    </html>
  );
}
