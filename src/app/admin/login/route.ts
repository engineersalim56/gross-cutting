import { NextResponse } from "next/server";
import { parseBasicAuth } from "@/lib/admin/basic-auth";
import { authenticate } from "@/lib/admin/owner";
import { createSession } from "@/lib/admin/sessions";
import { clearLoginFailures, loginAllowed, recordLoginFailure } from "@/lib/admin/login-limit";
import { SESSION_COOKIE, adminDb, getClientIp } from "@/lib/admin/session-cookie";

// Sign-in uses the browser's own Basic auth prompt instead of an HTML password form.
// A public page with an email and password form on a small new site gets flagged by
// Google Safe Browsing as "Deceptive pages"; the browser prompt has no page to flag.
// After a correct prompt the usual session cookie is set, so the rest of /admin is unchanged.

const NO_INDEX = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" };

function challenge(message: string): NextResponse {
  return new NextResponse(message, {
    status: 401,
    headers: { ...NO_INDEX, "WWW-Authenticate": 'Basic realm="Admin", charset="UTF-8"', "Content-Type": "text/plain; charset=utf-8" },
  });
}

export async function GET(request: Request) {
  const creds = parseBasicAuth(request.headers.get("authorization"));
  if (!creds) return challenge("Sign in required.");

  const db = adminDb();
  const keys = [`ip:${getClientIp(request.headers)}`, `email:${creds.email}`];
  if (!loginAllowed(db, keys)) {
    return new NextResponse("Too many attempts. Try again in 15 minutes.", {
      status: 429,
      headers: { ...NO_INDEX, "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const user = authenticate(db, creds.email, creds.password);
  if (!user) {
    recordLoginFailure(db, keys);
    return challenge("Email or password is incorrect.");
  }
  clearLoginFailures(db, keys);

  const { token, expiresAt } = createSession(db, user.id);
  const response = NextResponse.redirect(new URL("/admin", request.url), 303);
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expiresAt),
  });
  for (const [k, v] of Object.entries(NO_INDEX)) response.headers.set(k, v);
  return response;
}
