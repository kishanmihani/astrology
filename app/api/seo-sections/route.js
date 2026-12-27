import { NextResponse } from "next/server";
import { hasSameOrigin, isAdminAuthenticated } from "../../../lib/admin-auth";
import { createSeoSection, readSeoSections } from "../../../lib/seo-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const authenticated = await isAdminAuthenticated();
    const { searchParams } = new URL(request.url);
    const pagePath = searchParams.get("path") || "/";

    const sections = await readSeoSections({
      pagePath,
      includeDrafts: authenticated,
    });

    return NextResponse.json(
      { sections, authenticated },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to fetch SEO sections.", error);
    return NextResponse.json(
      { error: "Could not load SEO sections." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function POST(request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  try {
    const section = await createSeoSection(body);
    return NextResponse.json(
      { section },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const status =
      error.message?.includes("must ") ||
      error.message?.includes("Please ") ||
      error.message?.includes("Invalid")
        ? 400
        : 500;
    return NextResponse.json(
      { error: error.message || "Could not create SEO section." },
      { status },
    );
  }
}
