import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuote, QUOTE_STATUSES } from "@/lib/admin/quotes";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../AdminNav";
import { setQuoteStatusAction } from "../actions";

/** Malaysian numbers are often typed with a leading 0: wa.me needs the country code. */
function waNumber(contact: string) {
  const digits = contact.replace(/\D/g, "");
  return digits.startsWith("0") ? `60${digits.slice(1)}` : digits;
}

export default async function QuoteDetail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const q = getQuote(adminDb(), Number(id));
  if (!q) notFound();
  const rows: [string, string][] = [
    ["Service", q.service], ["Postcode or area", q.postcode], ["Size", q.size], ["Frequency", q.frequency], ["Language", q.locale === "ms" ? "Bahasa Melayu" : "English"],
  ];
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <Link href="/admin/quotes" className="text-sm font-semibold text-forest underline">← All quote requests</Link>
        <h1 className="mt-3 text-2xl font-bold text-forest">{q.name}</h1>
        <p className="mt-1 text-sm text-body">
          Received {new Date(q.createdAt).toISOString().slice(0, 16).replace("T", " ")} UTC · {q.forwarded ? "also sent to your webhook" : "saved here only (not sent to a webhook)"}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`tel:${q.contact.replace(/[^\d+]/g, "")}`} className="inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-semibold text-white">Call {q.contact}</a>
          <a href={`https://wa.me/${waNumber(q.contact)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-forest px-6 font-semibold text-forest hover:bg-sage">WhatsApp</a>
        </div>
        <dl className="mt-6 grid gap-3 rounded-2xl border border-border bg-white p-5 sm:grid-cols-2">
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt className="text-xs font-semibold uppercase text-body">{k}</dt><dd className="text-charcoal">{v}</dd></div>
          ))}
          {q.message && <div className="sm:col-span-2"><dt className="text-xs font-semibold uppercase text-body">Message</dt><dd className="whitespace-pre-wrap text-charcoal">{q.message}</dd></div>}
        </dl>
        <h2 className="mt-8 text-lg font-bold text-forest">Photos</h2>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {q.photoFiles.map((f) => (
            <li key={f}>
              <a href={`/uploads/${f}`} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/uploads/${f}`} alt={`Photo from ${q.name}`} className="aspect-[4/3] w-full rounded-xl object-cover" />
              </a>
            </li>
          ))}
        </ul>
        <h2 className="mt-8 text-lg font-bold text-forest">Status</h2>
        <form action={setQuoteStatusAction} className="mt-3 flex flex-wrap gap-2">
          <input type="hidden" name="id" value={q.id} />
          {QUOTE_STATUSES.map((s) => (
            <button
              key={s}
              type="submit"
              name="status"
              value={s}
              aria-pressed={q.status === s}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold capitalize ${q.status === s ? "border-forest bg-forest text-white" : "border-border text-forest hover:bg-sage"}`}
            >
              {s}
            </button>
          ))}
        </form>
        <p className="mt-10"><Link href={`/admin/quotes/${q.id}/delete`} className="text-sm font-semibold text-red-800 underline">Delete this request…</Link></p>
      </main>
    </>
  );
}
