export const prerender = false;

const urls = [
  "/",
  "/en",
  "/work/kawi-100m",
  "/work/kawi-corpus",
  "/work/nolra",
  "/work/kawi-200m",
  "/en/work/kawi-100m",
  "/en/work/kawi-corpus",
  "/en/work/nolra",
  "/en/work/kawi-200m",
];

export function GET(): Response {
  const entries = urls
    .map((path) => "<url><loc>" + "https://aryaseptian.my.id" + path + "</loc></url>")
    .join("");
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    entries +
    "</urlset>";
  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}