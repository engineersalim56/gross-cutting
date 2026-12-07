"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./LogoMark";

type Item = { href: string; label: string };

export function HeaderBar({
  lang,
  other,
  items,
  quote,
  quoteHref,
  langLabel,
  menuLabel,
  closeLabel,
  name,
}: {
  lang: string;
  other: string;
  items: Item[];
  quote: string;
  quoteHref: string;
  langLabel: string;
  menuLabel: string;
  closeLabel: string;
  name: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const otherHref = pathname.replace(new RegExp(`^/${lang}`), `/${other}`);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-forest text-white shadow-[0_8px_30px_-12px_rgba(31,69,57,0.55)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href={`/${lang}`} aria-label={name} className="flex items-center gap-3">
          <LogoMark className="size-11" />
          <span>
            <span className="block text-base font-bold leading-tight">Malaysia Grass</span>
            <span className="block text-xs font-medium text-white/70">Cutting &amp; Cleaning</span>
          </span>
        </Link>

        <nav aria-label={lang === "ms" ? "Navigasi utama" : "Main navigation"} className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active(item.href) ? "bg-lime text-charcoal" : "text-white/90 hover:bg-white/10 hover:text-white"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href={otherHref} hrefLang={other} className="hidden rounded-full border border-white/30 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 md:inline">
            {langLabel}
          </Link>
          <Link href={quoteHref} className="btn btn-primary">
            {quote}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpen((v) => !v)}
            className="flex size-12 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={lang === "ms" ? "Menu mudah alih" : "Mobile menu"} className="fixed inset-x-0 top-[65px] z-40 h-[calc(100svh-65px)] overflow-y-auto bg-forest p-4 lg:hidden">
          <ul className="grid gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-xl px-4 font-semibold ${active(item.href) ? "bg-lime text-charcoal" : "text-white hover:bg-white/10"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={otherHref} hrefLang={other} className="flex min-h-12 items-center rounded-xl px-4 font-semibold text-white/80 hover:bg-white/10">
                {langLabel}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
