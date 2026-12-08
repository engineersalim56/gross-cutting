import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Coarse gate so unauthenticated requests get a real 307/401 before any page streams.
// It only checks that a session cookie exists; every admin page, action and route still
// validates the session itself (requireAdmin / getAdminOrNull).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin/login")) return NextResponse.next();
  if (request.cookies.has("admin_session")) return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

// /admin/upload is left out on purpose: the proxy would buffer the whole upload in memory
// (default cap 10 MB). That route checks the session itself and answers 401.
export const config = { matcher: ["/admin", "/admin/((?!upload$).*)"] };
