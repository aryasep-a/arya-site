import { Buffer } from "node:buffer";
import { CSP } from "../legacy/kawi-demo/csp";
import { DEMO_HTML_B64 } from "../legacy/kawi-demo/demo_html";

export const prerender = false;

export function GET(): Response {
  const html = Buffer.from(DEMO_HTML_B64, "base64").toString("utf8");
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": CSP,
      "x-content-type-options": "nosniff",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}