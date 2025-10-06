import { match as matchLocale } from "@formatjs/intl-localematcher";
import { NextResponse, NextRequest } from "next/server";
import { i18n, LanguageType } from "./i18n.config";
import Negotiator from "negotiator";

function getLocale(request: NextRequest) {
    const negotiaroHeaders: Record<string, string> = {};
    request.headers.forEach((value, key) => {
        negotiaroHeaders[key] = value;
    });
    const locales: LanguageType[] = i18n.locales;
    const languages = new Negotiator({ headers: negotiaroHeaders }).languages();
    let local = '';

    try {
        local = matchLocale(languages, locales, i18n.defaultLocale);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        local = i18n.defaultLocale;
    }
    return local;
}

export async function middleware(request: NextRequest) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-url', request.url);

    const pathName = request.nextUrl.pathname;
    
    const pathNameIsMissingLocal = i18n.locales.every(
        (locale) => !pathName.startsWith(`/${locale}`)
    );
    // if path name is missing local
    // Redirect to default locale
    if(pathNameIsMissingLocal) {
        const local = getLocale(request);
        return NextResponse.redirect(
            new URL(`/${local}${pathName}`, request.url)
        )
    }

    return NextResponse.next({
        headers: requestHeaders
    });
}

export const config = {
    // Matcher ignoring `/_next/`, `/api/`, ..etc
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
    ],
};