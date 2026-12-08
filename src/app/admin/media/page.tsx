import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../AdminNav";
import { UploadForm } from "./UploadForm";
import { deleteMediaAction, saveAltAction, setPosterAction } from "./actions";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-charcoal";
const small = "min-h-11 rounded-full border border-border px-4 text-sm font-semibold text-forest hover:bg-sage";

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  const media = listMedia(adminDb());
  const images = media.filter((m) => m.kind === "image");
  const mb = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="text-2xl font-bold text-forest">Media</h1>
        <p className="mt-1 text-sm text-body">Photos are resized and cleaned of location data on upload. Videos: MP4 (H.264) plays best everywhere.</p>
        {error === "in_use" && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">
            That file is used by a project, a job or a quote request. Remove it there first.
          </p>
        )}
        <div className="mt-6">
          <UploadForm />
        </div>
        {media.length === 0 ? (
          <p className="mt-8 text-body">Nothing uploaded yet.</p>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {media.map((m) => (
              <li key={m.id} className="overflow-hidden rounded-2xl border border-border bg-white">
                {m.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/uploads/${m.file}`} alt={m.altEn} width={m.width ?? undefined} height={m.height ?? undefined} className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <video src={`/uploads/${m.file}`} controls preload="metadata" className="aspect-[4/3] w-full bg-charcoal" />
                )}
                <div className="grid gap-3 p-4">
                  <p className="text-xs text-body">
                    {m.kind === "image" ? `Photo ${m.width}×${m.height}` : "Video"} · {mb(m.bytes)}
                  </p>
                  <form action={saveAltAction} className="grid gap-2">
                    <input type="hidden" name="id" value={m.id} />
                    <label className="text-xs font-semibold text-forest">
                      Description (English)
                      <input name="altEn" defaultValue={m.altEn} maxLength={200} className={input} />
                    </label>
                    <label className="text-xs font-semibold text-forest">
                      Description (Malay)
                      <input name="altMs" defaultValue={m.altMs} maxLength={200} className={input} />
                    </label>
                    <button type="submit" className={`${small} w-fit`}>Save descriptions</button>
                  </form>
                  {m.kind === "video" && (
                    <form action={setPosterAction} className="grid gap-2">
                      <input type="hidden" name="id" value={m.id} />
                      <label className="text-xs font-semibold text-forest">
                        Cover photo for this video (optional)
                        <select name="posterId" defaultValue={m.posterId ?? ""} className={input}>
                          <option value="">None (browser shows the first frame)</option>
                          {images.map((i) => (
                            <option key={i.id} value={i.id}>{i.altEn || i.file}</option>
                          ))}
                        </select>
                      </label>
                      <button type="submit" className={`${small} w-fit`}>Save cover</button>
                    </form>
                  )}
                  <form action={deleteMediaAction}>
                    <input type="hidden" name="id" value={m.id} />
                    <button type="submit" className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-800 hover:bg-red-50">
                      Delete
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
