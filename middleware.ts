import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedPaths = [
  "/inicio",
  "/jogos",
  "/jogar",
  "/rodada",
  "/sala",
  "/criar",
  "/local"
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const shouldProtect = protectedPaths.some((path) => pathname.startsWith(path));
  if (!shouldProtect) {
    return NextResponse.next();
  }

  const session = request.cookies.get("mm_session")?.value;
  if (!session) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/inicio/:path*",
    "/jogos/:path*",
    "/jogar/:path*",
    "/rodada/:path*",
    "/sala/:path*",
    "/criar/:path*",
    "/local/:path*"
  ]
};
