import { NextResponse } from "next/server";
import { hasSameOrigin, isAdminAuthenticated } from "../../../lib/admin-auth";
import { createBlog, readBlogs } from "../../../lib/blog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const authenticated = await isAdminAuthenticated();
    const blogs = await readBlogs({ includeDrafts: authenticated });
    return NextResponse.json(
      { blogs, authenticated },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to fetch blogs.", error);
    return NextResponse.json(
      { error: "Could not load blog posts." },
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
    const blog = await createBlog(body);
    return NextResponse.json(
      { blog },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const status = error.message?.includes("must ") || error.message?.includes("Invalid")
      ? 400
      : 500;
    return NextResponse.json(
      { error: error.message || "Could not create blog post." },
      { status },
    );
  }
}
