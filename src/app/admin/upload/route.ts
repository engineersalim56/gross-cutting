import { NextResponse } from "next/server";
import { storeMedia, UploadError } from "@/lib/admin/media";
import { adminDb, getAdminOrNull } from "@/lib/admin/session-cookie";

const clean = (value: FormDataEntryValue | null) => (typeof value === "string" ? value.trim().slice(0, 200) : "");

export async function POST(request: Request) {
  if (!(await getAdminOrNull())) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  // CSRF: the browser sends Origin on same-site POSTs; it must match this site's host.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost = "";
  try {
    originHost = origin ? new URL(origin).host : "";
  } catch {
    originHost = "";
  }
  if (!originHost || originHost !== host) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }
  try {
    const media = await storeMedia(adminDb(), {
      bytes: Buffer.from(await file.arrayBuffer()),
      altEn: clean(form.get("altEn")),
      altMs: clean(form.get("altMs")),
    });
    return NextResponse.json(media);
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json({ error: error.code }, { status: error.code === "too_large" ? 413 : 400 });
    }
    throw error;
  }
}
