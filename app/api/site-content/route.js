import { NextResponse } from "next/server";
import { siteContent } from "../../../data/content";
import { readSiteContent } from "../../../lib/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const content = await readSiteContent();
    return NextResponse.json(
      { content },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to read saved site content.", error);
    return NextResponse.json(
      { error: siteContent.ui.contentLoadError },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
