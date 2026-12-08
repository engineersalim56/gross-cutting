import Link from "next/link";
import { logoutAction } from "./login/actions";
import { countQuotes } from "@/lib/admin/quotes";
import { adminDb } from "@/lib/admin/session-cookie";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/jobs", label: "Before and after" },
  { href: "/admin/quotes", label: "Quotes" },
];

export function AdminNav() {
  const fresh = countQuotes(adminDb()).new;
  return (
    <header className="border-b border-border bg-white">
      <nav aria-label="Admin" className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-5 py-3">
        <span className="mr-4 font-bold text-forest">Admin</span>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-forest hover:bg-sage">
            {l.label}
            {l.href === "/admin/quotes" && fresh > 0 && <span className="ml-2 rounded-full bg-lime px-2 text-xs text-charcoal" aria-label={`${fresh} new`}>{fresh}</span>}
          </Link>
        ))}
        <form action={logoutAction} className="ml-auto">
          <button type="submit" className="min-h-11 rounded-full border border-border px-4 text-sm font-semibold text-forest hover:bg-sage">
            Log out
          </button>
        </form>
      </nav>
    </header>
  );
}
