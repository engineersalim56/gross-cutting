import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../AdminNav";
import { MediaPicker } from "../../MediaPicker";
import { ProjectForm } from "../ProjectForm";

export default async function NewProject() {
  await requireAdmin();
  const media = listMedia(adminDb());
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-6 text-2xl font-bold text-forest">Add project</h1>
        <ProjectForm defaults={{}} picker={<MediaPicker name="mediaId" legend="Photo or video" media={media} />} />
      </main>
    </>
  );
}
