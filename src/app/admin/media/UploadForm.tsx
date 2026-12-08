"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const ERRORS: Record<string, string> = {
  type: "Not a supported file. Use JPEG, PNG or WebP photos, or MP4 or WebM videos.",
  too_large: "File is too large (photos up to 15 MB, videos up to 50 MB).",
  empty: "The file is empty.",
  unauthorized: "Your session ended. Log in again.",
  forbidden: "Upload was blocked. Reload the page and try again.",
};

const input = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 text-charcoal";

export function UploadForm() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [altEn, setAltEn] = useState("");
  const [altMs, setAltMs] = useState("");
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<string[]>([]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const files = Array.from(fileInput.current?.files ?? []);
    if (files.length === 0) {
      setLines(["Choose at least one photo or video."]);
      return;
    }
    setBusy(true);
    const out: string[] = [];
    for (const file of files) {
      const body = new FormData();
      body.set("file", file);
      body.set("altEn", altEn);
      body.set("altMs", altMs);
      try {
        const res = await fetch("/admin/upload", { method: "POST", body });
        if (res.ok) out.push(`${file.name}: uploaded`);
        else out.push(`${file.name}: ${ERRORS[(await res.json().catch(() => ({}))).error] ?? "Upload failed."}`);
      } catch {
        out.push(`${file.name}: network error, try again.`);
      }
      setLines([...out]);
    }
    setBusy(false);
    if (fileInput.current) fileInput.current.value = "";
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-border bg-white p-6">
      <h2 className="text-lg font-bold text-forest">Upload photos or videos</h2>
      <label className="block text-sm font-semibold text-forest">
        Files
        <input ref={fileInput} type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" className={input} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-forest">
          Describe what the photo shows (English)
          <input value={altEn} onChange={(e) => setAltEn(e.target.value)} maxLength={200} className={input} />
        </label>
        <label className="block text-sm font-semibold text-forest">
          Describe what the photo shows (Malay)
          <input value={altMs} onChange={(e) => setAltMs(e.target.value)} maxLength={200} className={input} />
        </label>
      </div>
      <button type="submit" disabled={busy} className="min-h-11 w-fit rounded-full bg-forest px-6 font-semibold text-white disabled:opacity-60">
        {busy ? "Uploading…" : "Upload"}
      </button>
      <ul aria-live="polite" className="text-sm text-body">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </form>
  );
}
