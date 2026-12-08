import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Coarse gate so unauthenticated requests get a real 307/401 before any page streams.
// It only checks that a session cookie exists; every admin page, action and route still
// validates the session itself (requireAdmin / getAdminOrNull).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin/login")) return NextResponse.next();
  if (request.cookies.has("admin_session")) return NextResponse.next();
  if (pathname.startsWith("/admin/upload")) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export const config = { matcher: ["/admin/:path*"] };
