"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/config/site";
import { whatsappMessageFor } from "@/config/whatsapp-messages";
import { WhatsAppIcon } from "./WhatsAppIcon";

// Fixed contact button on every page. Opens WhatsApp with a message written for
// the page the visitor is on. Renders nothing until a number is configured.
export function FloatingWhatsApp({ lang, number, label }: { lang: Locale; number: string; label: string }) {
  const pathname = usePathname();
  if (!number) return null;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessageFor(lang, pathname))}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="wa-float fixed bottom-4 right-4 z-40 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#1fa855] px-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:-translate-y-0.5 hover:bg-[#178a45] focus-visible:outline-offset-4 sm:bottom-6 sm:right-6 sm:px-5"
    >
      <WhatsAppIcon className="size-7 shrink-0" />
      <span className="hidden text-sm font-semibold sm:inline">{label}</span>
    </a>
  );
}
