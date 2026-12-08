import Link from "next/link";
import { kindLabels } from "@/config/projects";
import { listProjects } from "@/lib/admin/content";
import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../AdminNav";
import { deleteProjectAction } from "./actions";

export default async function ProjectsAdmin() {
  await requireAdmin();
  const db = adminDb();
  const media = new Map(listMedia(db).map((m) => [m.id, m]));
  const items = listProjects(db);
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-forest">Projects</h1>
          <Link href="/admin/projects/new" className="inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-semibold text-white">Add project</Link>
        </div>
        <p className="mt-1 text-sm text-body">These appear first in “More of our work” on the Projects page. The original photos stay below them.</p>
        {items.length === 0 ? (
          <p className="mt-8 text-body">No projects added yet.</p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {items.map((p) => {
              const m = media.get(p.mediaId);
              return (
                <li key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-white p-4">
                  {m?.kind === "video" ? (
                    <video src={`/uploads/${m.file}`} preload="metadata" muted className="size-20 rounded-lg bg-charcoal object-cover" />
                  ) : m ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/uploads/${m.file}`} alt="" className="size-20 rounded-lg object-cover" />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-forest">{p.titleEn}</p>
                    <p className="text-sm text-body">{p.titleMs} · {kindLabels.en[p.kind]}{p.area ? ` · ${p.area}` : ""}</p>
                  </div>
                  <Link href={`/admin/projects/${p.id}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-semibold text-forest hover:bg-sage">Edit</Link>
                  <form action={deleteProjectAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-800 hover:bg-red-50">Delete</button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </>
  );
}
