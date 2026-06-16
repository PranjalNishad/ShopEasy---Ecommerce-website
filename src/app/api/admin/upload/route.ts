import { NextResponse, type NextRequest } from "next/server";
import { isAdmin } from "@/server/session";
import { isCloudinaryConfigured, uploadImage } from "@/server/cloudinary";

/** POST /api/admin/upload — multipart image upload to Cloudinary (ADMIN only). */
export async function POST(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Not authorized" }, { status: 403 });
  }
  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: "Image uploads are not configured. Set CLOUDINARY_* env vars." },
      { status: 501 },
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  try {
    const url = await uploadImage(buffer);
    return NextResponse.json({ url });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
