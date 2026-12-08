"use server";

import { redirect } from "next/navigation";
import { ContentError, createProject, deleteProject, updateProject, type ProjectInput } from "@/lib/admin/content";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import type { FormState } from "../form-state";

const FIELDS = ["mediaId", "kind", "titleEn", "titleMs", "bodyEn", "bodyMs", "area"] as const;

export async function saveProjectAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(form.get(f) ?? "")]));
  const id = Number(form.get("id") ?? 0);
  try {
    if (id > 0) updateProject(adminDb(), id, values as unknown as ProjectInput);
    else createProject(adminDb(), values as unknown as ProjectInput);
  } catch (error) {
    if (error instanceof ContentError) return { errors: error.fields, values };
    throw error;
  }
  redirect("/admin/projects");
}

export async function deleteProjectAction(form: FormData): Promise<void> {
  await requireAdmin();
  deleteProject(adminDb(), Number(form.get("id")));
  redirect("/admin/projects");
}
