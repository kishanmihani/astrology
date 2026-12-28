import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { getDatabase } from "./mongodb";

export const ADMIN_SESSION_COOKIE = "astrology_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;
const ADMIN_USERS_COLLECTION = "admin_users";
const ADMIN_SETTINGS_COLLECTION = "admin_settings";
const SESSION_SECRET_DOC_ID = "session_secret";

const globalForAdminAuth = globalThis;

export function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (typeof password !== "string" || typeof storedHash !== "string") {
    return false;
  }

  const [salt, expectedHex, extra] = storedHash.split(":");
  if (!salt || !expectedHex || extra) {
    return false;
  }

  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(derived, expected);
}

async function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32) {
    return process.env.ADMIN_SESSION_SECRET;
  }

  if (globalForAdminAuth._adminSessionSecret) {
    return globalForAdminAuth._adminSessionSecret;
  }

  if (!process.env.MONGODB_URI) {
    return null;
  }

  try {
    const db = await getDatabase();
    const settings = db.collection(ADMIN_SETTINGS_COLLECTION);
    const existing = await settings.findOne({ _id: SESSION_SECRET_DOC_ID });
    if (existing?.secret && existing.secret.length >= 32) {
      globalForAdminAuth._adminSessionSecret = existing.secret;
      return existing.secret;
    }

    const generated = randomBytes(32).toString("hex");
    await settings.updateOne(
      { _id: SESSION_SECRET_DOC_ID },
      {
        $setOnInsert: {
          secret: generated,
          createdAt: new Date(),
        },
      },
      { upsert: true },
    );

    const saved = await settings.findOne({ _id: SESSION_SECRET_DOC_ID });
    const secret = saved?.secret || generated;
    globalForAdminAuth._adminSessionSecret = secret;
    return secret;
  } catch {
    return null;
  }
}

async function findActiveDbAdmin(username) {
  if (!process.env.MONGODB_URI || !username) {
    return null;
  }

  try {
    const db = await getDatabase();
    return await db.collection(ADMIN_USERS_COLLECTION).findOne({
      username,
      role: "admin",
      active: true,
    });
  } catch {
    return null;
  }
}

async function checkDbAdminStatus() {
  if (!process.env.MONGODB_URI) {
    return { ok: false, reason: "MONGODB_URI is not configured on the server." };
  }

  try {
    const db = await getDatabase();
    const user = await db.collection(ADMIN_USERS_COLLECTION).findOne(
      { role: "admin", active: true },
      { projection: { _id: 1 } },
    );
    if (!user) {
      return { ok: false, reason: "No active admin user found in database." };
    }
    return { ok: true, reason: null };
  } catch (err) {
    return {
      ok: false,
      reason: `Database connection failed (${err?.name || "Error"}). Check MONGODB_URI and MongoDB Atlas Network Access (0.0.0.0/0).`,
    };
  }
}

export async function getAdminConfigurationError() {
  const hasEnvCredentials = Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD);
  if (!hasEnvCredentials) {
    const dbStatus = await checkDbAdminStatus();
    if (!dbStatus.ok) {
      return dbStatus.reason;
    }
  }

  const secret = await getSessionSecret();
  if (!secret || secret.length < 32) {
    return "ADMIN_SESSION_SECRET must be at least 32 characters (and MongoDB session secret could not be loaded).";
  }

  return null;
}

function safeCompare(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

export async function credentialsMatch(username, password) {
  if (typeof username !== "string" || typeof password !== "string" || !username || !password) {
    return false;
  }

  const dbAdmin = await findActiveDbAdmin(username);
  if (dbAdmin && verifyPassword(password, dbAdmin.passwordHash)) {
    return true;
  }

  if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
    const usernameMatches = safeCompare(username, process.env.ADMIN_USERNAME);
    const passwordMatches = safeCompare(password, process.env.ADMIN_PASSWORD);
    return usernameMatches && passwordMatches;
  }

  return false;
}

export async function createAdminSession(username) {
  const secret = await getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }

  const payload = Buffer.from(
    JSON.stringify({
      username,
      expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
    }),
  ).toString("base64url");
  const signature = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export async function verifyAdminSessionToken(token) {
  if (typeof token !== "string") {
    return false;
  }

  const secret = await getSessionSecret();
  if (!secret) {
    return false;
  }

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) {
    return false;
  }

  const expectedSignature = createHmac("sha256", secret)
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

  if (
    typeof session.username !== "string" ||
    !session.username ||
    !Number.isFinite(session.expiresAt) ||
    session.expiresAt <= Date.now()
  ) {
    return false;
  }

  if (process.env.ADMIN_USERNAME && session.username === process.env.ADMIN_USERNAME) {
    return true;
  }

  const dbAdmin = await findActiveDbAdmin(session.username);
  return Boolean(dbAdmin);
}

export async function isAdminAuthenticated() {
  if (await getAdminConfigurationError()) {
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
