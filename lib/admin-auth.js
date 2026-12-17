import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "astrology_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

export function getAdminConfigurationError() {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
    return "Admin credentials are not configured.";
  }

  if (!process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) {
    return "ADMIN_SESSION_SECRET must be at least 32 characters.";
  }

  return null;
}

function safeCompare(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export function credentialsMatch(username, password) {
  const expectedUsername = process.env.ADMIN_USERNAME || "";
  const expectedPassword = process.env.ADMIN_PASSWORD || "";
  const usernameMatches = safeCompare(username, expectedUsername);
  const passwordMatches = safeCompare(password, expectedPassword);

  return usernameMatches && passwordMatches;
}

export function createAdminSession(username) {
  const payload = Buffer.from(
    JSON.stringify({
      username,
      expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
    }),
  ).toString("base64url");
  const signature = createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token) {
  if (typeof token !== "string") {
    return false;
  }

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) {
    return false;
  }

  const expectedSignature = createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(payload)
    .digest();
  const providedSignature = Buffer.from(signature, "base64url");

  if (
    expectedSignature.length !== providedSignature.length ||
    !timingSafeEqual(expectedSignature, providedSignature)
  ) {
    return false;
  }

  let session;
  try {
    session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return false;
  }

  if (session === null || typeof session !== "object") {
    return false;
  }

  return (
    session.username === process.env.ADMIN_USERNAME &&
    Number.isFinite(session.expiresAt) &&
    session.expiresAt > Date.now()
  );
}

export async function isAdminAuthenticated() {
  if (getAdminConfigurationError()) {
    return false;
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export function hasSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return true;
  }

  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export const adminSessionDurationSeconds = SESSION_DURATION_SECONDS;
