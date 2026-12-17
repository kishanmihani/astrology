import { NextResponse } from "next/server";
import { adminUi } from "../../../../data/content";
import { hasSameOrigin, isAdminAuthenticated } from "../../../../lib/admin-auth";
import { readSiteContent, updateSiteContent } from "../../../../lib/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  try {
    const content = await readSiteContent();
    return NextResponse.json(
      { content },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to load content for the admin editor.", error);
    return NextResponse.json(
      { error: adminUi.errors.loadFailed },
      { status: 500 },
    );
  }
}

export async function PUT(request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 1024 * 1024) {
    return NextResponse.json({ error: "Content section is too large." }, { status: 413 });
  }

  let update;
  try {
    update = await request.json();
  } catch {
    return NextResponse.json({ error: adminUi.errors.invalidJson }, { status: 400 });
  }

  if (
    update === null ||
    typeof update !== "object" ||
    typeof update.section !== "string" ||
    !Object.hasOwn(update, "value")
  ) {
    return NextResponse.json({ error: adminUi.errors.invalidJson }, { status: 400 });
  }

  try {
    const content = await updateSiteContent(update.section, update.value);
    return NextResponse.json(
      { content },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error.message === "Unknown content section." || error.message.includes(" must ")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error("Failed to save admin content.", error);
    return NextResponse.json({ error: adminUi.errors.saveFailed }, { status: 500 });
  }
}
