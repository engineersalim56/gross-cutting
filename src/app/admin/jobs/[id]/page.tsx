import { notFound } from "next/navigation";
import { getJob } from "@/lib/admin/content";
import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../AdminNav";
import { MediaPicker } from "../../MediaPicker";
import { JobForm } from "../JobForm";

export default async function EditJob({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const db = adminDb();
  const job = getJob(db, Number(id));
  if (!job) notFound();
  const photos = listMedia(db).filter((m) => m.kind === "image");
  const defaults: Record<string, string> = {
    beforeId: job.beforeId, afterId: job.afterId, titleEn: job.titleEn, titleMs: job.titleMs,
    bodyEn: job.bodyEn, bodyMs: job.bodyMs, area: job.area ?? "",
  };
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-6 text-2xl font-bold text-forest">Edit before and after job</h1>
        <JobForm
          id={job.id}
          defaults={defaults}
          beforePicker={<MediaPicker name="beforeId" legend="Before photo" media={photos} selected={job.beforeId} />}
          afterPicker={<MediaPicker name="afterId" legend="After photo" media={photos} selected={job.afterId} />}
        />
      </main>
    </>
  );
}
