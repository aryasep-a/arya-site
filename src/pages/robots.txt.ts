export const prerender = false;

export function GET(): Response {
  return new Response(
    "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://aryaseptian.my.id/sitemap.xml\n",
    { headers: { "content-type": "text/plain; charset=utf-8" } },
  );
}
