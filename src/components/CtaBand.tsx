import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";
import { WhatsAppButton } from "./WhatsAppButton";
import { Reveal } from "./Reveal";

// Closing call to action: a rounded card with a real job photo behind it.
export function CtaBand({ lang, d }: { lang: Locale; d: Dictionary }) {
  return (
    <section className="mx-auto max-w-[120rem] px-5 md:px-20 pb-0 pt-5">
      <Reveal className="relative isolate overflow-hidden rounded-3xl bg-forest text-white shadow-xl">
        <Image src="/images/work/work-10.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/85 to-forest/40" />
        <div className="flex flex-col items-start gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10 md:py-14">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">{d.cta.title}</h2>
            <p className="mt-3 max-w-xl text-white/90">{d.cta.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${lang}/quote`} className="btn btn-primary">
              {d.cta.button}
            </Link>
            <WhatsAppButton label={d.whatsappCta} message={d.whatsappMessage} light />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
