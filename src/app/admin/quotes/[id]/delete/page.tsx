import Link from "next/link";
import { notFound } from "next/navigation";
import { getQuote } from "@/lib/admin/quotes";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../../AdminNav";
import { deleteQuoteAction } from "../../actions";

export default async function ConfirmDelete({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const q = getQuote(adminDb(), Number(id));
  if (!q) notFound();
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-xl px-5 py-8">
        <h1 className="text-2xl font-bold text-forest">Delete this request?</h1>
        <p className="mt-3 text-body">
          The request from <strong>{q.name}</strong> and its {q.photoFiles.length} photo{q.photoFiles.length === 1 ? "" : "s"} will be removed permanently. This cannot be undone.
        </p>
        <form action={deleteQuoteAction} className="mt-6 flex flex-wrap gap-3">
          <input type="hidden" name="id" value={q.id} />
          <button type="submit" className="min-h-11 rounded-full bg-red-800 px-6 font-semibold text-white">Delete permanently</button>
          <Link href={`/admin/quotes/${q.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-6 font-semibold text-forest hover:bg-sage">Keep it</Link>
        </form>
      </main>
    </>
  );
}
