import { NextResponse } from "next/server";
import { defaultLocale, locales } from "./i18n/config";

// Every page lives under its language (/en, /tr, …). A visit without one is sent to the
// language the visitor chose before (the "locale" cookie) or the first one their browser asks for.
function preferredLocale(request) {
    const saved = request.cookies.get("locale")?.value;
    if (saved && locales.includes(saved)) return saved;
    const header = request.headers.get("accept-language") || "";
    for (const part of header.split(",")) {
        const code = part.split(";")[0].trim().toLowerCase().slice(0, 2);
        if (locales.includes(code)) return code;
    }
    return defaultLocale;
}

export function proxy(request) {
    const { pathname } = request.nextUrl;
    if (locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
    const url = request.nextUrl.clone();
    url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    matcher: ["/((?!_next|api|img|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest).*)"]
};
