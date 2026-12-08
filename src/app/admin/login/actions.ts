"use server";

import { redirect } from "next/navigation";
import { authenticate } from "@/lib/admin/owner";
import { createSession } from "@/lib/admin/sessions";
import { clearLoginFailures, loginAllowed, recordLoginFailure } from "@/lib/admin/login-limit";
import { adminDb, endSession, requestIp, setSessionCookie } from "@/lib/admin/session-cookie";

export type LoginState = { error?: string };

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(form.get("password") ?? "").slice(0, 500);
  const db = adminDb();
  const keys = [`ip:${await requestIp()}`, `email:${email}`];

  if (!loginAllowed(db, keys)) {
    return { error: "Too many attempts. Try again in 15 minutes." };
  }
  const user = authenticate(db, email, password);
  if (!user) {
    recordLoginFailure(db, keys);
    return { error: "Email or password is incorrect." };
  }
  clearLoginFailures(db, keys);
  const { token, expiresAt } = createSession(db, user.id);
  await setSessionCookie(token, expiresAt);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await endSession();
  redirect("/admin/login");
}
