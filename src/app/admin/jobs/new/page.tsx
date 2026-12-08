import { listMedia } from "@/lib/admin/media";
import { adminDb, requireAdmin } from "@/lib/admin/session-cookie";
import { AdminNav } from "../../AdminNav";
import { MediaPicker } from "../../MediaPicker";
import { JobForm } from "../JobForm";

export default async function NewJob() {
  await requireAdmin();
  const photos = listMedia(adminDb()).filter((m) => m.kind === "image");
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="mb-6 text-2xl font-bold text-forest">Add before and after job</h1>
        <JobForm
          defaults={{}}
          beforePicker={<MediaPicker name="beforeId" legend="Before photo" media={photos} />}
          afterPicker={<MediaPicker name="afterId" legend="After photo" media={photos} />}
        />
      </main>
    </>
  );
}
