"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import type { Locale } from "@/config/site";
import type { Dictionary } from "@/dictionaries/types";

type Status = "idle" | "sending" | "success" | "error";

export function QuoteForm({ lang, d }: { lang: Locale; d: Dictionary }) {
  const id = useId();
  const q = d.quote;
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [challenge, setChallenge] = useState({ a: 0, b: 0 });
  const [openedAt, setOpenedAt] = useState(0);
  const ms = lang === "ms";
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
