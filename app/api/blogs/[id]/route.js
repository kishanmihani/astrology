import { NextResponse } from "next/server";
import { hasSameOrigin, isAdminAuthenticated } from "../../../../lib/admin-auth";
import { deleteBlog, updateBlog } from "../../../../lib/blog-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(request, { params }) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  try {
    const blog = await updateBlog(id, body);
    return NextResponse.json(
      { blog },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error.message === "Blog post not found.") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    const status = error.message?.includes("must ") || error.message?.includes("Invalid")
      ? 400
      : 500;
    return NextResponse.json(
      { error: error.message || "Could not update blog post." },
      { status },
    );
  }
}

export async function DELETE(request, { params }) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Admin sign-in required." }, { status: 401 });
  }

  const { id } = await params;
  try {
    await deleteBlog(id);
    return NextResponse.json(
      { deleted: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error.message === "Blog post not found.") {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Could not delete blog post." },
      { status: 500 },
    );
  }
}
