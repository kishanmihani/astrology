import { NextResponse } from "next/server";
import { Binary } from "mongodb";
import { hasSameOrigin, isAdminAuthenticated } from "../../../../lib/admin-auth";
import { getDatabase } from "../../../../lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export async function POST(request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "Please choose an image file." }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WebP, or GIF images are allowed." },
        { status: 400 },
      );
    }

    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 5 MB." },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const db = await getDatabase();
    const result = await db.collection("media_assets").insertOne({
      filename: (file.name || "image").slice(0, 120),
      contentType: file.type,
      size: buffer.length,
      data: new Binary(buffer),
      createdAt: new Date(),
    });

    const id = result.insertedId.toString();
    return NextResponse.json(
      {
        id,
        url: `/api/media/${id}`,
        filename: file.name || "image",
        contentType: file.type,
        size: buffer.length,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to upload image to MongoDB.", error);
    return NextResponse.json(
      { error: "Could not upload image. Please try again." },
      { status: 500 },
    );
  }
}
