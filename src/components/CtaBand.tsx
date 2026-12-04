import Link from "next/link";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { WhatsAppButton } from "./WhatsAppButton";
import { Reveal } from "./Reveal";

export function CtaBand({ lang, d }: { lang: Locale; d: Dictionary }) {
  return (
    <section className="bg-forest text-white">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">{d.cta.title}</h2>
          <p className="mt-2 max-w-xl text-white/90">{d.cta.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/${lang}/quote`} className="inline-flex min-h-12 items-center justify-center rounded-md bg-lime px-6 py-3 font-semibold text-charcoal hover:brightness-95">
            {d.cta.button}
          </Link>
          <WhatsAppButton label={d.whatsappCta} message={d.whatsappMessage} className="border-white text-white hover:bg-white/10" />
        </div>
      </Reveal>
    </section>
  );
}
