import { NextResponse } from "next/server";

// Multi-tenant routing: school1.<ROOT_DOMAIN>/anything  ->  /t/school1/anything
// Set ROOT_DOMAIN (e.g. anulm.example) when deploying. Without it, use /t/<slug> paths.
const ROOT = (process.env.ROOT_DOMAIN || "").toLowerCase();
const SLUG = /^[a-z0-9](?:[a-z0-9-]{0,40}[a-z0-9])?$/;

export function proxy(request) {
  if (!ROOT) return NextResponse.next();
  const host = (request.headers.get("host") || "").toLowerCase().split(":")[0];
  if (!host.endsWith("." + ROOT)) return NextResponse.next();
  const sub = host.slice(0, -(ROOT.length + 1));
  if (sub === "www" || !SLUG.test(sub)) return NextResponse.next();
  const url = request.nextUrl.clone();
  if (url.pathname.startsWith("/t/") || url.pathname === "/privacy" || url.pathname === "/terms") return NextResponse.next();
  url.pathname = `/t/${sub}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico|robots.txt|sw.js).*)"],
};
