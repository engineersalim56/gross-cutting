import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "./AdminNav";

const count = (sql: string) => (adminDb().prepare(sql).get() as { n: number }).n;

export default async function AdminHome() {
  const user = await requireAdmin();
  const stats = [
    { label: "Media files", value: count("SELECT COUNT(*) AS n FROM media") },
    { label: "Projects added", value: count("SELECT COUNT(*) AS n FROM projects") },
    { label: "Before and after jobs", value: count("SELECT COUNT(*) AS n FROM jobs") },
    { label: "New quote requests", value: count("SELECT COUNT(*) AS n FROM quotes WHERE status = 'new'") },
  ];
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-5xl px-5 py-8">
        <h1 className="text-2xl font-bold text-forest">Dashboard</h1>
        <p className="mt-1 text-sm text-body">Signed in as {user.email}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="rounded-2xl border border-border bg-white p-5">
              <p className="text-3xl font-bold text-forest">{s.value}</p>
              <p className="mt-1 text-sm text-body">{s.label}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
