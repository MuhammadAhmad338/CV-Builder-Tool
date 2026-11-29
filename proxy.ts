import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, isEnglishOnlyPath } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first, ...rest] = pathname.split("/");
  const restPath = `/${rest.join("/")}`;

  // English keeps the unprefixed URLs: /en/builder → /builder (permanent).
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = restPath;
    return NextResponse.redirect(url, 308);
  }

  if (first && hasLocale(first)) {
    // Guides are English-only: /de/guides/x → /guides/x.
    if (isEnglishOnlyPath(restPath)) {
      const url = request.nextUrl.clone();
      url.pathname = restPath;
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Everything else is English, served from app/[lang] with lang = "en".
  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!api|_next|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|.*\\..*).*)"],
};
