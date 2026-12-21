import { CSP } from "../legacy/kawi-demo/csp";
import { DEMO_HTML } from "../legacy/kawi-demo/demo_html";

export const prerender = false;

export function GET(): Response {
  return new Response(DEMO_HTML, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "content-security-policy": CSP,
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "strict-origin-when-cross-origin",
      "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
      "cross-origin-opener-policy": "same-origin",
      "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
      "cache-control": "no-store",
    },
  });
}
