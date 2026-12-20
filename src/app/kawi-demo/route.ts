import { DEMO_HTML_B64 } from "./demo_html";
import { CSP } from "./csp";

// Kawi-100M live demo (transformers.js in-browser). CSP scoped karena halaman ini
// memuat script dari cdn.jsdelivr.net dan mengunduh bobot dari huggingface.co.
export async function GET() {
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
