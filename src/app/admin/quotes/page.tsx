import Link from "next/link";
import { countQuotes, listQuotes, QUOTE_STATUSES, type QuoteStatus } from "@/lib/admin/quotes";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../AdminNav";

const LABEL: Record<QuoteStatus, string> = { new: "New", quoted: "Quoted", won: "Won", lost: "Lost" };

export default async function QuotesAdmin({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status } = await searchParams;
  const active = QUOTE_STATUSES.find((s) => s === status);
  const db = adminDb();
  const counts = countQuotes(db);
  const items = listQuotes(db, active);
  const tab = (href: string, label: string, on: boolean, n?: number) => (
    <Link
      key={label}
      href={href}
      aria-current={on ? "page" : undefined}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${on ? "border-forest bg-forest text-white" : "border-border text-forest hover:bg-sage"}`}
    >
      {label}
      {n !== undefined && <span className={`rounded-full px-2 text-xs ${on ? "bg-white/20" : "bg-sage"}`}>{n}</span>}
    </Link>
  );
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="text-2xl font-bold text-forest">Quote requests</h1>
        <p className="mt-1 text-sm text-body">Every request from the website is saved here, even if the email or webhook is not set up.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tab("/admin/quotes", "All", !active)}
          {QUOTE_STATUSES.map((s) => tab(`/admin/quotes?status=${s}`, LABEL[s], active === s, counts[s]))}
        </div>
        {items.length === 0 ? (
          <p className="mt-8 text-body">No quote requests here yet.</p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {items.map((q) => (
              <li key={q.id}>
                <Link href={`/admin/quotes/${q.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-border bg-white p-4 hover:bg-sage/40">
                  <span className="font-semibold text-forest">{q.name}</span>
                  <span className="text-sm text-body">{q.service}{q.postcode ? ` · ${q.postcode}` : ""}</span>
                  <span className="text-sm text-body">{new Date(q.createdAt).toISOString().slice(0, 16).replace("T", " ")} UTC</span>
                  <span className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${q.status === "new" ? "bg-lime text-charcoal" : "bg-sage text-forest"}`}>{LABEL[q.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
