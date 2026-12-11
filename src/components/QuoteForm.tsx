"use client";

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";

type Status = "idle" | "sending" | "success" | "error";
type Photo = { id: string; name: string; dataUrl: string };

const MAX_PHOTOS = 5;

// Shrinks a photo in the browser (longest side 1280px, JPEG) so several fit in one request.
async function shrinkPhoto(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return canvas.toDataURL("image/jpeg", 0.78);
}

export function QuoteForm({ lang, d }: { lang: Locale; d: Dictionary }) {
  const id = useId();
  const q = d.quote;
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [challenge, setChallenge] = useState({ a: 0, b: 0 });
  const [openedAt, setOpenedAt] = useState(0);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoMsg, setPhotoMsg] = useState("");
  const galleryRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const ms = lang === "ms";
  const pt = ms
    ? { label: "Gambar kawasan", help: "Pilihan: sehingga 5 gambar kawasan yang perlu dipotong atau dibersihkan. Gambar membantu kami memberi sebut harga yang lebih tepat, tetapi anda boleh menghantar borang tanpa gambar.", upload: "Muat naik gambar", camera: "Ambil gambar", remove: "Buang gambar", full: "Maksimum 5 gambar.", bad: "Gambar ini tidak boleh dibaca. Cuba gambar JPG atau PNG.", required: "Sila tambah sekurang-kurangnya satu gambar kawasan.", count: "gambar dipilih" }
    : { label: "Photos of the area", help: "Optional: up to 5 photos of the area to be cut or cleaned. Photos help us give a more accurate quote, but you can send the form without them.", upload: "Upload photos", camera: "Take a photo", remove: "Remove photo", full: "Maximum 5 photos.", bad: "This photo could not be read. Try a JPG or PNG.", required: "Please add at least one photo of the area.", count: "photo(s) added" };
  const ph = ms
    ? { name: "cth. Ahmad Ismail", contact: "cth. 012 345 6789", postcode: "cth. 47400 atau Petaling Jaya", size: "cth. laman depan, kira-kira 20 x 30 kaki", message: "cth. rumput sudah tinggi, ada pagar di sebelah, boleh hantar gambar" }
    : { name: "e.g. Ahmad Ismail", contact: "e.g. 012 345 6789", postcode: "e.g. 47400 or Petaling Jaya", size: "e.g. front lawn, about 20 x 30 ft", message: "e.g. grass is knee-high, fence on one side, I can send photos" };

  // Simple human check: a small sum, plus a minimum fill-in time. Needs no outside service.
  useEffect(() => {
    setChallenge({ a: 2 + Math.floor(Math.random() * 7), b: 2 + Math.floor(Math.random() * 7) });
    setOpenedAt(Date.now());
  }, []);

  // Pre-fill the message with a plan built on the Plans page, if there is one.
  useEffect(() => {
    try {
      const plan = sessionStorage.getItem("gc-plan");
      const box = document.getElementById(`${id}-message`) as HTMLTextAreaElement | null;
      if (plan && box && !box.value) box.value = plan;
    } catch {
      /* ignore */
    }
  }, [id]);

  async function addFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    setPhotoMsg("");
    const room = MAX_PHOTOS - photos.length;
    if (files.length > room) setPhotoMsg(pt.full);
    const added: Photo[] = [];
    for (const file of files.slice(0, Math.max(room, 0))) {
      try {
        if (!file.type.startsWith("image/")) throw new Error("type");
        added.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: file.name.slice(0, 80) || "photo.jpg", dataUrl: await shrinkPhoto(file) });
      } catch {
        setPhotoMsg(pt.bad);
      }
    }
    if (added.length) {
      setPhotos((prev) => [...prev, ...added].slice(0, MAX_PHOTOS));
      setFieldErrors((prev) => {
        const { photos: _drop, ...rest } = prev;
        void _drop;
        return rest;
      });
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = {
      name: data.get("name"),
      contact: data.get("contact"),
      postcode: data.get("postcode"),
      service: data.get("service"),
      size: data.get("size"),
      frequency: data.get("frequency"),
      message: data.get("message"),
      photos: photos.map(({ name, dataUrl }) => ({ name, dataUrl })),
      consent: data.get("consent") === "on",
      website: data.get("website"),
      human: { a: challenge.a, b: challenge.b, answer: Number(data.get("human")), ms: Date.now() - openedAt },
      locale: lang,
    };

    const errors: Record<string, string> = {};
    if (String(body.name ?? "").trim().length < 2) errors.name = q.invalid;
    if (!/^\+?[0-9 ()-]+$/.test(String(body.contact ?? "")) || String(body.contact).replace(/\D/g, "").length < 8)
      errors.contact = q.invalid;
    if (!body.service) errors.service = q.invalid;
    if (!body.consent) errors.consent = q.invalid;
    if (body.human.answer !== challenge.a + challenge.b) errors.human = q.invalid;
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setMessage(q.invalid);
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && json.ok) {
        setStatus("success");
        setMessage(q.success);
        form.reset();
        setPhotos([]);
        setPhotoMsg("");
        setChallenge({ a: 2 + Math.floor(Math.random() * 7), b: 2 + Math.floor(Math.random() * 7) });
        setOpenedAt(Date.now());
        return;
      }
      if (res.status === 422 && json.fields) {
        const mapped: Record<string, string> = {};
        for (const key of Object.keys(json.fields)) mapped[key] = q.invalid;
        setFieldErrors(mapped);
        setStatus("error");
        setMessage(q.invalid);
        return;
      }
      setStatus("error");
      setMessage(res.status === 503 ? q.unavailable : q.error);
    } catch {
      setStatus("error");
      setMessage(q.error);
    }
  }

  const field = "mt-1 block w-full rounded-md border border-border bg-white px-3 py-3 text-charcoal focus:border-forest";
  const label = "block text-sm font-semibold text-charcoal";
  const err = "mt-1 text-sm text-red-700";

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-lg border border-border bg-white p-6 md:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          {q.name} <span aria-hidden="true">*</span>
        </label>
        <input id={`${id}-name`} name="name" autoComplete="name" placeholder={ph.name} required className={field} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? `${id}-name-err` : undefined} />
        {fieldErrors.name && <p id={`${id}-name-err`} className={err}>{fieldErrors.name}</p>}
      </div>

      <div>
        <label htmlFor={`${id}-contact`} className={label}>
          {q.contact} <span aria-hidden="true">*</span>
        </label>
        <input id={`${id}-contact`} name="contact" type="tel" inputMode="tel" autoComplete="tel" placeholder={ph.contact} required className={field} aria-invalid={!!fieldErrors.contact} aria-describedby={`${id}-contact-help${fieldErrors.contact ? ` ${id}-contact-err` : ""}`} />
        <p id={`${id}-contact-help`} className="mt-1 text-sm text-body">{q.whyContact}</p>
        {fieldErrors.contact && <p id={`${id}-contact-err`} className={err}>{fieldErrors.contact}</p>}
      </div>

      <div>
        <label htmlFor={`${id}-postcode`} className={label}>{q.postcode}</label>
        <input id={`${id}-postcode`} name="postcode" autoComplete="postal-code" placeholder={ph.postcode} className={field} />
      </div>

      <div>
        <label htmlFor={`${id}-service`} className={label}>
          {q.service} <span aria-hidden="true">*</span>
        </label>
        <select id={`${id}-service`} name="service" required defaultValue="" className={field} aria-invalid={!!fieldErrors.service}>
          <option value="" disabled>{lang === "ms" ? "Pilih" : "Choose"}</option>
          {q.serviceOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
        {fieldErrors.service && <p className={err}>{fieldErrors.service}</p>}
      </div>

      <div>
        <label htmlFor={`${id}-size`} className={label}>{q.size}</label>
        <input id={`${id}-size`} name="size" placeholder={ph.size} className={field} />
      </div>

      <div>
        <label htmlFor={`${id}-frequency`} className={label}>{q.frequency}</label>
        <select id={`${id}-frequency`} name="frequency" defaultValue="" className={field}>
          <option value="" disabled>{lang === "ms" ? "Pilih" : "Choose"}</option>
          {q.frequencyOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2" role="group" aria-labelledby={`${id}-photos-label`} aria-describedby={`${id}-photos-help`}>
        <p id={`${id}-photos-label`} className={label}>
          {pt.label} <span className="font-normal text-body">({ms ? "pilihan" : "optional"})</span>
        </p>
        <p id={`${id}-photos-help`} className="mt-1 text-sm text-body">{pt.help}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button type="button" className="btn btn-outline" onClick={() => galleryRef.current?.click()} disabled={photos.length >= MAX_PHOTOS}>
            {pt.upload}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => cameraRef.current?.click()} disabled={photos.length >= MAX_PHOTOS}>
            {pt.camera}
          </button>
        </div>
        <input ref={galleryRef} type="file" accept="image/*" multiple className="sr-only" tabIndex={-1} aria-hidden="true" onChange={addFiles} />
        <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={addFiles} />
        {photos.length > 0 && (
          <>
            <p className="mt-3 text-sm font-semibold text-forest" role="status">{photos.length} / {MAX_PHOTOS} {pt.count}</p>
            <ul className="mt-2 flex flex-wrap gap-3">
              {photos.map((photo) => (
                <li key={photo.id} className="relative size-24 overflow-hidden rounded-lg border border-border bg-sage">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.dataUrl} alt="" className="size-full object-cover" />
                  <button
                    type="button"
                    aria-label={`${pt.remove}: ${photo.name}`}
                    onClick={() => setPhotos((prev) => prev.filter((x) => x.id !== photo.id))}
                    className="absolute right-1 top-1 inline-flex size-7 items-center justify-center rounded-full bg-charcoal/80 text-sm font-bold text-white hover:bg-charcoal"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {photoMsg && <p className="mt-2 text-sm text-red-700" role="alert">{photoMsg}</p>}
        {fieldErrors.photos && <p className={err}>{pt.bad}</p>}
      </div>

      <div className="md:col-span-2">
        <label htmlFor={`${id}-message`} className={label}>{q.message}</label>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={1000} placeholder={ph.message} className={field} />
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it in. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>{q.honeypot}</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="md:col-span-2">
        <label htmlFor={`${id}-human`} className={label}>
          {ms ? "Bukan robot: berapakah" : "Not a robot: what is"} {challenge.a} + {challenge.b}? <span aria-hidden="true">*</span>
        </label>
        <input id={`${id}-human`} name="human" type="text" inputMode="numeric" autoComplete="off" placeholder={ms ? "Taip jawapan" : "Type the answer"} className={`${field} max-w-48`} aria-invalid={!!fieldErrors.human} />
        {fieldErrors.human && <p className={err}>{ms ? "Jawapan tidak betul." : "That answer is not right."}</p>}
      </div>

      <div className="md:col-span-2">
        <label className="flex items-start gap-3 text-sm text-body">
          <input id={`${id}-consent`} name="consent" type="checkbox" className="mt-1 size-5 accent-forest" aria-invalid={!!fieldErrors.consent} />
          <span>{q.consent} <span aria-hidden="true">*</span></span>
        </label>
        {fieldErrors.consent && <p className={err}>{fieldErrors.consent}</p>}
      </div>

      <div className="md:col-span-2 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-primary"
        >
          {status === "sending" ? q.sending : q.submit}
        </button>
        <p role="status" aria-live="polite" className={status === "error" ? "text-red-700" : "text-forest"}>
          {message}
        </p>
      </div>
    </form>
  );
}
