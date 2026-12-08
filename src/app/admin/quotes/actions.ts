"use server";

import { redirect } from "next/navigation";
import { deleteQuote, QUOTE_STATUSES, setQuoteStatus, type QuoteStatus } from "@/lib/admin/quotes";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";

export async function setQuoteStatusAction(form: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(form.get("id"));
  const status = String(form.get("status")) as QuoteStatus;
  if (!Number.isInteger(id) || !QUOTE_STATUSES.includes(status)) redirect("/admin/quotes");
  setQuoteStatus(adminDb(), id, status);
  redirect(`/admin/quotes/${id}`);
}

export async function deleteQuoteAction(form: FormData): Promise<void> {
  await requireAdmin();
  const id = Number(form.get("id"));
  if (Number.isInteger(id)) deleteQuote(adminDb(), id);
  redirect("/admin/quotes");
}
