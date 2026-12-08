"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import { ERROR_TEXT, type FormState } from "../form-state";
import { saveJobAction } from "./actions";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 text-charcoal";

export function JobForm({ id, defaults, beforePicker, afterPicker }: { id?: number; defaults: Record<string, string>; beforePicker: ReactNode; afterPicker: ReactNode }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveJobAction, {});
  const v = (k: string) => state.values?.[k] ?? defaults[k] ?? "";
  const err = (k: string) => (state.errors?.[k] ? ERROR_TEXT[state.errors[k]] ?? "Invalid." : undefined);
  const alert = (k: string) => err(k) && <p role="alert" className="-mt-3 text-sm font-semibold text-red-700">{err(k)}</p>;
  const field = (k: string, label: string, max: number, textarea = false) => (
    <label className="block text-sm font-semibold text-forest">
      {label}
      {textarea ? (
        <textarea name={k} defaultValue={v(k)} maxLength={max} rows={3} className={`${input} py-2`} aria-invalid={!!err(k)} />
      ) : (
        <input name={k} defaultValue={v(k)} maxLength={max} className={input} aria-invalid={!!err(k)} />
      )}
      {err(k) && <span role="alert" className="mt-1 block text-sm text-red-700">{err(k)}</span>}
    </label>
  );
  // Submitting through a transition (not `action={}`) stops React clearing the fields after an error.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };
  return (
    <form onSubmit={submit} className="grid gap-5">
      {id ? <input type="hidden" name="id" value={id} /> : null}
      {beforePicker}
      {alert("beforeId")}
      {afterPicker}
      {alert("afterId")}
      {field("titleEn", "Title (English)", 120)}
      {field("titleMs", "Title (Malay)", 120)}
      {field("bodyEn", "What changed (English)", 400, true)}
      {field("bodyMs", "What changed (Malay)", 400, true)}
      {field("area", "Area (optional, for example Puchong)", 60)}
      <button type="submit" disabled={pending} className="min-h-11 w-fit rounded-full bg-forest px-6 font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save job"}
      </button>
    </form>
  );
}
