import { NextResponse } from "next/server";
import { adminUi } from "../../../../data/content";
import { hasSameOrigin, isAdminAuthenticated } from "../../../../lib/admin-auth";
import {
  listEditablePages,
  readLocationPageContent,
  readServicePageContent,
  updateLocationPageContent,
  updateServicePageContent,
} from "../../../../lib/page-content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const slug = searchParams.get("slug");
  const service = searchParams.get("service");

  try {
    if (!type) {
      return NextResponse.json(
        { pages: listEditablePages() },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (type === "service" && slug) {
      const data = await readServicePageContent(slug);
      return NextResponse.json(
        { data },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (type === "location" && service && slug) {
      const data = await readLocationPageContent(service, slug);
      if (!data) {
        return NextResponse.json({ error: "Unknown location page." }, { status: 404 });
      }
      return NextResponse.json(
        { data },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json({ error: "Invalid page request." }, { status: 400 });
  } catch (error) {
    console.error("Failed to load editable page from MongoDB.", error);
    return NextResponse.json(
      { error: error.message || adminUi.errors.loadFailed },
      { status: error.message?.startsWith("Unknown") ? 404 : 500 },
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
  if (contentLength > 2 * 1024 * 1024) {
    return NextResponse.json({ error: "Page content is too large." }, { status: 413 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: adminUi.errors.invalidJson }, { status: 400 });
  }

  if (
    body === null ||
    typeof body !== "object" ||
    typeof body.type !== "string" ||
    typeof body.slug !== "string" ||
    !Object.hasOwn(body, "data")
  ) {
    return NextResponse.json({ error: "Invalid page update payload." }, { status: 400 });
  }

  try {
    let saved;
    if (body.type === "service") {
      saved = await updateServicePageContent(body.slug, body.data);
    } else if (body.type === "location" && typeof body.service === "string") {
      saved = await updateLocationPageContent(body.service, body.slug, body.data);
    } else {
      return NextResponse.json({ error: "Invalid page type." }, { status: 400 });
    }

    return NextResponse.json(
      { data: saved },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const isClientError =
      error.message?.startsWith("Unknown") || error.message?.includes(" must ");
    if (!isClientError) {
      console.error("Failed to save page content to MongoDB.", error);
    }
    return NextResponse.json(
      { error: error.message || adminUi.errors.saveFailed },
      { status: isClientError ? 400 : 500 },
    );
  }
}
