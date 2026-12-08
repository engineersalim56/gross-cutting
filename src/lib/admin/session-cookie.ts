import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import type { DatabaseSync } from "node:sqlite";
import { getDb } from "./db.ts";
import { ensureOwner } from "./owner.ts";
import { getSessionUser, deleteSession, type SessionUser } from "./sessions.ts";

export const SESSION_COOKIE = "admin_session";

let ownerChecked = false;

/** The shared database, with the owner account created/synced from env on first use. */
export function adminDb(): DatabaseSync {
  const db = getDb();
  if (!ownerChecked) {
    ensureOwner(db, { ADMIN_EMAIL: process.env.ADMIN_EMAIL, ADMIN_PASSWORD: process.env.ADMIN_PASSWORD });
    ownerChecked = true;
  }
  return db;
}

export async function setSessionCookie(token: string, expiresAt: number): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
}

export async function clearSessionCookie(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/** The signed-in user, or null. Never redirects: safe for route handlers. */
export async function getAdminOrNull(): Promise<SessionUser | null> {
  await connection(); // request-time only: sessions and Date.now() must never be prerendered
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return getSessionUser(adminDb(), token);
}

/** Call at the top of every admin page and action. Redirects to the login page when not signed in. */
export async function requireAdmin(): Promise<SessionUser> {
  const user = await getAdminOrNull();
  if (!user) redirect("/admin/login");
  return user;
}

export async function endSession(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (token) deleteSession(adminDb(), token);
  await clearSessionCookie();
}

export function getClientIp(h: Headers): string {
  return (h.get("x-forwarded-for") ?? "unknown").split(",")[0].trim() || "unknown";
}

export async function requestIp(): Promise<string> {
  return getClientIp(await headers());
}
