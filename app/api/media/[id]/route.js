import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase } from "../../../../lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  const { id } = await params;

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid image ID." }, { status: 400 });
  }

  try {
    const db = await getDatabase();
    const asset = await db
      .collection("media_assets")
      .findOne({ _id: new ObjectId(id) });

    if (!asset || !asset.data) {
      return NextResponse.json({ error: "Image not found." }, { status: 404 });
    }

    const bytes = asset.data.buffer
      ? Buffer.from(asset.data.buffer).subarray(0, asset.data.length())
      : Buffer.from(asset.data);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": asset.contentType || "application/octet-stream",
        "Content-Length": String(bytes.length),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Failed to serve image from MongoDB.", error);
    return NextResponse.json({ error: "Failed to load image." }, { status: 500 });
  }
}
