"use client";

import { startTransition, useActionState, type FormEvent, type ReactNode } from "react";
import { kindLabels } from "@/config/projects";
import { ERROR_TEXT, type FormState } from "../form-state";
import { saveProjectAction } from "./actions";

const input = "mt-1 block min-h-11 w-full rounded-lg border border-border bg-white px-3 text-charcoal";

export function ProjectForm({ id, defaults, picker }: { id?: number; defaults: Record<string, string>; picker: ReactNode }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProjectAction, {});
  const v = (k: string) => state.values?.[k] ?? defaults[k] ?? "";
  const err = (k: string) => (state.errors?.[k] ? ERROR_TEXT[state.errors[k]] ?? "Invalid." : undefined);
  const field = (k: string, label: string, props: { textarea?: boolean; max: number }) => (
    <label className="block text-sm font-semibold text-forest">
      {label}
      {props.textarea ? (
        <textarea name={k} defaultValue={v(k)} maxLength={props.max} rows={3} className={`${input} py-2`} aria-invalid={!!err(k)} />
      ) : (
        <input name={k} defaultValue={v(k)} maxLength={props.max} className={input} aria-invalid={!!err(k)} />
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
      {picker}
      {err("mediaId") && <p role="alert" className="-mt-3 text-sm font-semibold text-red-700">{err("mediaId")}</p>}
      <label className="block text-sm font-semibold text-forest">
        Group
        <select name="kind" defaultValue={v("kind") || "slope"} className={input}>
          {Object.entries(kindLabels.en).map(([k, label]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
      </label>
      {field("titleEn", "Title (English)", { max: 120 })}
      {field("titleMs", "Title (Malay)", { max: 120 })}
      {field("bodyEn", "What the photo or video shows (English)", { textarea: true, max: 400 })}
      {field("bodyMs", "What the photo or video shows (Malay)", { textarea: true, max: 400 })}
      {field("area", "Area (optional, for example Shah Alam)", { max: 60 })}
      <button type="submit" disabled={pending} className="min-h-11 w-fit rounded-full bg-forest px-6 font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save project"}
      </button>
    </form>
  );
}
