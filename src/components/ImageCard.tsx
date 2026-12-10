import Image from "next/image";
import Link from "next/link";

// Image card: image, small label, heading, short description and a link cue.
// Lifts slightly and zooms the photo on hover; motion is removed for visitors who
// prefer reduced motion (global rule in globals.css).
//
// Two forms:
// - default: the whole card is one link (used by the equipment cards);
// - `button`: the card shows a real button. The button is the only link, stretched over
//   the card with an overlay so the whole card is still clickable without nesting links.
export function ImageCard({
  href,
  image,
  alt,
  label,
  badge,
  title,
  body,
  cta,
  priority = false,
  button = false,
}: {
  href: string;
  image: string;
  alt: string;
  label?: string;
  /** Small tag over the photo, e.g. "Example image". */
  badge?: string;
  title: string;
  body: string;
  cta: string;
  priority?: boolean;
  button?: boolean;
}) {
  const card =
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(31,69,57,0.06)] transition duration-300 hover:-translate-y-1 hover:border-forest-deep/40 hover:shadow-[0_18px_40px_-18px_rgba(31,69,57,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  const media = (
    <span className="relative block aspect-[4/3] overflow-hidden bg-sage">
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/35 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      {badge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest shadow-sm backdrop-blur">{badge}</span>}
    </span>
  );

  if (button) {
    return (
      <article className={`${card} focus-within:ring-2 focus-within:ring-forest-deep`}>
        {media}
        <div className="flex flex-1 flex-col p-5">
          {label && <span className="text-xs font-semibold uppercase tracking-wide text-forest-deep">{label}</span>}
          <h3 className="mt-1 text-xl font-semibold leading-snug text-forest">{title}</h3>
          <p className="mt-2 flex-1 text-body">{body}</p>
          <Link href={href} className="btn btn-outline mt-5 w-full after:absolute after:inset-0 after:content-[''] sm:w-auto sm:self-start">
            {cta}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
          </Link>
        </div>
      </article>
    );
  }

  return (
    <Link href={href} className={card}>
      {media}
      <span className="flex flex-1 flex-col p-5">
        {label && <span className="text-xs font-semibold uppercase tracking-wide text-forest-deep">{label}</span>}
        <span className="mt-1 flex items-start justify-between gap-3 text-xl font-semibold leading-snug text-forest">
          {title}
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-lg text-forest-deep transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">↗</span>
        </span>
        <span className="mt-2 block flex-1 text-body">{body}</span>
        <span className="mt-4 inline-flex items-center gap-1 font-semibold text-forest-deep">
          {cta}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">→</span>
        </span>
      </span>
    </Link>
  );
}
