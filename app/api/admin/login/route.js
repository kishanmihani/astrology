import { NextResponse } from "next/server";
import { adminUi } from "../../../../data/content";
import {
  ADMIN_SESSION_COOKIE,
  adminSessionDurationSeconds,
  createAdminSession,
  credentialsMatch,
  getAdminConfigurationError,
  hasSameOrigin,
} from "../../../../lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request) {
  if (!hasSameOrigin(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const configurationError = await getAdminConfigurationError();
  if (configurationError) {
    return NextResponse.json(
      { error: adminUi.errors.configMissing },
      { status: 503 },
    );
  }

  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ error: adminUi.errors.loginFailed }, { status: 400 });
  }

  if (credentials === null || typeof credentials !== "object") {
    return NextResponse.json({ error: adminUi.errors.loginFailed }, { status: 400 });
  }

  const username = typeof credentials.username === "string" ? credentials.username : "";
  const password = typeof credentials.password === "string" ? credentials.password : "";

  if (!(await credentialsMatch(username, password))) {
    return NextResponse.json({ error: adminUi.errors.loginFailed }, { status: 401 });
  }

  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    await createAdminSession(username),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: adminSessionDurationSeconds,
    },
  );

  return response;
}
