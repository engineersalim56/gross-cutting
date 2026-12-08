import { notFound } from "next/navigation";
import { getProject } from "@/lib/admin/content";
import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../AdminNav";
import { MediaPicker } from "../../MediaPicker";
import { ProjectForm } from "../ProjectForm";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const db = adminDb();
  const project = getProject(db, Number(id));
  if (!project) notFound();
  const media = listMedia(db);
  const defaults: Record<string, string> = {
    mediaId: project.mediaId, kind: project.kind, titleEn: project.titleEn, titleMs: project.titleMs,
    bodyEn: project.bodyEn, bodyMs: project.bodyMs, area: project.area ?? "",
  };
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-6 text-2xl font-bold text-forest">Edit project</h1>
        <ProjectForm id={project.id} defaults={defaults} picker={<MediaPicker name="mediaId" legend="Photo or video" media={media} selected={project.mediaId} />} />
      </main>
    </>
  );
}
