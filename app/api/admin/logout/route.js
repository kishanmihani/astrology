import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, hasSameOrigin } from "../../../../lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
