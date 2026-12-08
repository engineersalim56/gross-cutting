"use server";

import { redirect } from "next/navigation";
import { ContentError, createJob, deleteJob, updateJob, type JobInput } from "@/lib/admin/content";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import type { FormState } from "../form-state";

const FIELDS = ["beforeId", "afterId", "titleEn", "titleMs", "bodyEn", "bodyMs", "area"] as const;

export async function saveJobAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(form.get(f) ?? "")]));
  const id = Number(form.get("id") ?? 0);
  try {
    if (id > 0) updateJob(adminDb(), id, values as unknown as JobInput);
    else createJob(adminDb(), values as unknown as JobInput);
  } catch (error) {
    if (error instanceof ContentError) return { errors: error.fields, values };
    throw error;
  }
  redirect("/admin/jobs");
}

export async function deleteJobAction(form: FormData): Promise<void> {
  await requireAdmin();
  deleteJob(adminDb(), Number(form.get("id")));
  redirect("/admin/jobs");
}
