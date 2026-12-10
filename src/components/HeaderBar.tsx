"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./LogoMark";

type Item = { href: string; label: string; allLabel?: string; children?: { href: string; label: string }[] };

export function HeaderBar({
  lang,
  other,
  items,
  quote,
  quoteShort,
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
  quoteShort: string;
  quoteHref: string;
  langLabel: string;
  menuLabel: string;
  closeLabel: string;
  name: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null); // desktop dropdown: href of the open item
  const [subMobile, setSubMobile] = useState<string | null>(null); // mobile accordion
  const subRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [pathname]);
  useEffect(() => {
    if (!sub) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        subRef.current?.querySelector<HTMLButtonElement>(`button[aria-expanded="true"]`)?.focus();
        setSub(null);
      }
    };
    const onDown = (e: MouseEvent) => {
      if (subRef.current && !subRef.current.contains(e.target as Node)) setSub(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [sub]);

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const otherHref = pathname.replace(new RegExp(`^/${lang}`), `/${other}`);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-forest text-white shadow-[0_8px_30px_-12px_rgba(31,69,57,0.55)]">
      <div className="flex w-full items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-10">
        <Link href={`/${lang}`} aria-label={name} className="flex min-w-0 items-center gap-3">
          <Logo tone="light" compact />
        </Link>

        <nav aria-label={lang === "ms" ? "Navigasi utama" : "Main navigation"} className="hidden lg:block">
          <ul ref={subRef} className="flex items-center gap-1">
            {items.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setSub(item.href)}
                  onMouseLeave={() => setSub(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) setSub(null);
                  }}
                >
                  <div className={`flex items-center rounded-full ${active(item.href) ? "bg-lime text-charcoal" : "text-white/90 hover:bg-white/10 hover:text-white"}`}>
                    <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="py-2 pl-4 pr-1 text-sm font-semibold">
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={sub === item.href}
                      aria-controls={`menu-${item.href}`}
                      aria-label={`${item.label}: ${lang === "ms" ? "buka senarai" : "open list"}`}
                      onClick={() => setSub((v) => (v === item.href ? null : item.href))}
                      className="flex size-9 items-center justify-center rounded-full"
                    >
                      <svg viewBox="0 0 24 24" className={`size-4 transition-transform motion-reduce:transition-none ${sub === item.href ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                  </div>
                  {sub === item.href && (
                    <div id={`menu-${item.href}`} className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 ${item.children.length > 6 ? "w-[44rem]" : "w-72"}`}>
                      <ul className={`grid gap-x-2 gap-y-0.5 ${item.children.length > 6 ? "grid-cols-2" : "grid-cols-1"} rounded-2xl border border-border bg-white p-3 text-charcoal shadow-[0_24px_60px_-20px_rgba(15,40,30,0.5)]`}>
                        <li className="col-span-full">
                          <Link href={item.href} className="flex min-h-10 items-center rounded-lg px-3 text-sm font-bold text-forest hover:bg-sage">
                            {item.allLabel ?? item.label} →
                          </Link>
                        </li>
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className={`flex min-h-10 items-center rounded-lg px-3 text-sm font-medium hover:bg-sage ${pathname === c.href ? "bg-sage text-forest" : ""}`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm font-semibold transition ${active(item.href) ? "bg-lime text-charcoal" : "text-white/90 hover:bg-white/10 hover:text-white"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={otherHref} hrefLang={other} className="hidden rounded-full border border-white/30 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 md:inline">
            {langLabel}
          </Link>
          <Link href={quoteHref} className="btn btn-primary whitespace-nowrap">
            <span className="sm:hidden">{quoteShort}</span>
            <span className="hidden sm:inline">{quote}</span>
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpen((v) => !v)}
            className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 lg:hidden"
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
            {items.map((item) =>
              item.children ? (
                <li key={item.href}>
                  <div className={`flex items-center rounded-xl ${active(item.href) ? "bg-lime text-charcoal" : "text-white"}`}>
                    <Link href={item.href} className="flex min-h-12 flex-1 items-center px-4 font-semibold">{item.label}</Link>
                    <button
                      type="button"
                      aria-expanded={subMobile === item.href}
                      aria-controls={`mobile-${item.href}`}
                      aria-label={`${item.label}: ${lang === "ms" ? "buka senarai" : "open list"}`}
                      onClick={() => setSubMobile((v) => (v === item.href ? null : item.href))}
                      className="flex size-12 items-center justify-center"
                    >
                      <svg viewBox="0 0 24 24" className={`size-5 transition-transform motion-reduce:transition-none ${subMobile === item.href ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                  </div>
                  {subMobile === item.href && (
                    <ul id={`mobile-${item.href}`} className="mt-1 grid gap-0.5 border-l border-white/20 pl-3 ml-4">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined} className={`flex min-h-11 items-center rounded-lg px-3 text-sm ${pathname === c.href ? "bg-white/15 font-semibold text-white" : "text-white/90 hover:bg-white/10"}`}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`flex min-h-12 items-center rounded-xl px-4 font-semibold ${active(item.href) ? "bg-lime text-charcoal" : "text-white hover:bg-white/10"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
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
