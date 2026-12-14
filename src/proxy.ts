import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export function proxy(request: NextRequest) {
  const localeResponse = intlMiddleware(request);
  if (localeResponse.headers.has("location")) {
    return localeResponse;
  }

  const pathname = request.nextUrl.pathname;
  const dashboardPath = /^\/(en|ne)\/dashboard(?:\/|$)/.test(pathname);
  const sessionCookie = process.env.AUTH_SESSION_COOKIE ?? "house_map_session";

  if (dashboardPath && !request.cookies.has(sessionCookie)) {
    const locale = pathname.startsWith("/en") ? "en" : "ne";
    const loginUrl = new URL(`/${locale}/login`, request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return localeResponse;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
