import { defineMiddleware } from "astro:middleware";

const bypassPrefixes = ["/api/", "/kawi-demo", "/images/", "/favicon", "/.well-known/"];
const bypassPaths = ["/robots.txt", "/sitemap.xml"];

function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

export const onRequest = defineMiddleware((context, next) => {
  const pathname = context.url.pathname;

  if (
    bypassPaths.includes(pathname) ||
    bypassPrefixes.some((prefix) => pathname.startsWith(prefix)) ||
    pathname.includes(".")
  ) {
    return next();
  }

  const englishPath = isEnglishPath(pathname);
  const savedLocale = context.cookies.get("site_locale")?.value;

  if (savedLocale === "en" && !englishPath) {
    return context.redirect("/en" + (pathname === "/" ? "" : pathname) + context.url.search, 302);
  }
  if (savedLocale === "id" && englishPath) {
    const idPath = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return context.redirect(idPath + context.url.search, 302);
  }

  // Browser language is detected only on root entry; explicit /en links are respected.
  if (!savedLocale && pathname === "/") {
    const browserLanguage = (context.request.headers.get("accept-language") ?? "")
      .split(",")[0]?.split("-")[0]?.trim().toLowerCase();
    if (browserLanguage === "en") {
      return context.redirect("/en" + context.url.search, 302);
    }
  }

  return next();
});