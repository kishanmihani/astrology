import { NextResponse } from "next/server";
import { getCorsHeaders, withCors } from "./lib/cors";

export function middleware(request) {
  if (request.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: getCorsHeaders(request),
    });
  }

  const response = NextResponse.next();
  return withCors(response, request);
}

export const config = {
  matcher: "/api/:path*",
};
