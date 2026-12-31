"use server";

import { redirect } from "next/navigation";
import { endSession } from "@/lib/admin/session-cookie";

export async function logoutAction(): Promise<void> {
  await endSession();
  // Not back to /admin/login: the browser would resend the saved Basic credentials
  // and sign straight back in. Close the browser to forget them.
  redirect("/");
}
