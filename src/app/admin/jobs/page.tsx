import Link from "next/link";
import { listJobs } from "@/lib/admin/content";
import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../AdminNav";
import { deleteJobAction } from "./actions";

export default async function JobsAdmin() {
  await requireAdmin();
  const db = adminDb();
  const media = new Map(listMedia(db).map((m) => [m.id, m]));
  const items = listJobs(db);
  const thumb = (id: string) => {
    const m = media.get(id);
    // eslint-disable-next-line @next/next/no-img-element
    return m ? <img src={`/uploads/${m.file}`} alt="" className="size-20 rounded-lg object-cover" /> : null;
  };
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-forest">Before and after jobs</h1>
          <Link href="/admin/jobs/new" className="inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-semibold text-white">Add job</Link>
        </div>
        <p className="mt-1 text-sm text-body">These appear first in the “Before and after” section of the Projects page.</p>
        {items.length === 0 ? (
          <p className="mt-8 text-body">No jobs added yet.</p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {items.map((j) => (
              <li key={j.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-white p-4">
                <div className="flex gap-2">{thumb(j.beforeId)}{thumb(j.afterId)}</div>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-forest">{j.titleEn}</p>
                  <p className="text-sm text-body">{j.titleMs}{j.area ? ` · ${j.area}` : ""}</p>
                </div>
                <Link href={`/admin/jobs/${j.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold text-forest hover:bg-sage">Edit</Link>
                <form action={deleteJobAction}>
                  <input type="hidden" name="id" value={j.id} />
                  <button type="submit" className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-800 hover:bg-red-50">Delete</button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
