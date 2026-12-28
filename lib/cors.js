const DEFAULT_ALLOWED_METHODS = "GET, POST, PUT, PATCH, DELETE, OPTIONS";
const DEFAULT_ALLOWED_HEADERS = "Content-Type, Authorization";
const DEFAULT_ALLOWED_ORIGINS = ["https://astrology-k7ar.vercel.app"];

function parseAllowedOrigins() {
  const raw = process.env.CORS_ALLOWED_ORIGINS;
  const configured = raw
    ? raw
        .split(",")
        .map((origin) => origin.trim())
        .filter(Boolean)
    : [];

  return Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...configured]));
}

function isSameOrigin(origin, request) {
  if (!origin) {
    return false;
  }

  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

export function getCorsHeaders(request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = parseAllowedOrigins();
  const headers = new Headers();

  if (allowedOrigins.includes("*")) {
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Access-Control-Allow-Methods", DEFAULT_ALLOWED_METHODS);
    headers.set("Access-Control-Allow-Headers", DEFAULT_ALLOWED_HEADERS);
    return headers;
  }

  if (origin && (allowedOrigins.includes(origin) || isSameOrigin(origin, request))) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Credentials", "true");
    headers.set("Access-Control-Allow-Methods", DEFAULT_ALLOWED_METHODS);
    headers.set("Access-Control-Allow-Headers", DEFAULT_ALLOWED_HEADERS);
    headers.set("Vary", "Origin");
    return headers;
  }

  // Allow public read-only requests from any origin when CORS_ALLOWED_ORIGINS is not explicitly restricted.
  if (
    !process.env.CORS_ALLOWED_ORIGINS &&
    (request.method === "GET" || request.method === "HEAD" || request.method === "OPTIONS")
  ) {
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    headers.set("Access-Control-Allow-Headers", DEFAULT_ALLOWED_HEADERS);
  }

  return headers;
}

export function withCors(response, request) {
  const corsHeaders = getCorsHeaders(request);
  corsHeaders.forEach((value, key) => {
    response.headers.set(key, value);
  });
  return response;
}
