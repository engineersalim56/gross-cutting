import type { MediaRow } from "@/lib/admin/media";

/** Radio list of uploaded files with thumbnails. Server component: no client JavaScript. */
export function MediaPicker({ name, legend, media, selected, error }: { name: string; legend: string; media: MediaRow[]; selected?: string; error?: string }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="text-sm font-semibold text-forest">{legend}</legend>
      {media.length === 0 ? (
        <p className="text-sm text-body">Nothing to choose yet. Upload files in Media first.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {media.map((m) => (
            <li key={m.id}>
              <label className="block cursor-pointer overflow-hidden rounded-xl border border-border bg-white has-[:checked]:border-forest has-[:checked]:ring-2 has-[:checked]:ring-forest has-[:focus-visible]:outline has-[:focus-visible]:outline-2">
                <input type="radio" name={name} value={m.id} defaultChecked={m.id === selected} className="sr-only" />
                {m.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/uploads/${m.file}`} alt={m.altEn || "Uploaded photo"} className="aspect-square w-full object-cover" />
                ) : (
                  <video src={`/uploads/${m.file}`} preload="metadata" muted className="aspect-square w-full bg-charcoal object-cover" />
                )}
                <span className="block truncate px-2 py-1 text-xs text-body">{m.kind === "video" ? "Video · " : ""}{m.altEn || m.file}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
    </fieldset>
  );
}
