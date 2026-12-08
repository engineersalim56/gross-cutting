import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/bricolage-grotesque";
import "../globals.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <Suspense fallback={<p className="p-8 text-body">Loading…</p>}>{children}</Suspense>
      </body>
    </html>
  );
}
