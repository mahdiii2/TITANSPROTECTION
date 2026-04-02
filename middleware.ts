import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["fr", "en"] as const;
type Locale = (typeof locales)[number];

function hasLocale(pathname: string): pathname is `/${Locale}${string}` {
  return locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`) || pathname.startsWith(`/${l}#`));
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ignore Next internals and static files.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/robots.txt") ||
    pathname.startsWith("/sitemap.xml") ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  if (pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/fr";
    return NextResponse.redirect(url);
  }

  if (!hasLocale(pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = `/fr${pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next).*)"],
};

