"use server";

import { redirect } from "next/navigation";
import { deleteMedia, setPoster, updateMediaAlt } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";

const text = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function deleteMediaAction(form: FormData): Promise<void> {
  await requireAdmin();
  const result = deleteMedia(adminDb(), text(form, "id"));
  redirect(result.ok ? "/admin/media" : "/admin/media?error=in_use");
}

export async function saveAltAction(form: FormData): Promise<void> {
  await requireAdmin();
  updateMediaAlt(adminDb(), text(form, "id"), text(form, "altEn"), text(form, "altMs"));
  redirect("/admin/media");
}

export async function setPosterAction(form: FormData): Promise<void> {
  await requireAdmin();
  const posterId = text(form, "posterId");
  setPoster(adminDb(), text(form, "id"), posterId === "" ? null : posterId);
  redirect("/admin/media");
}
