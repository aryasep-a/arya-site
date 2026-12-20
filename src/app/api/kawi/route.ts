// Proxy chat API Kawi-100M (llama.cpp di compute + Cloudflare named tunnel).
// API key disimpan sebagai env Vercel (KAWI_API_KEY) — tidak pernah dikirim ke browser.
const API_URL = "https://kawi-api.aryaseptian.my.id/v1/chat/completions";

export async function POST(req: Request) {
  const key = process.env.KAWI_API_KEY;
  if (!key) {
    return Response.json(
      { error: "KAWI_API_KEY belum diset di environment. Demo fallback ke mode in-browser." },
      { status: 503 },
    );
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "body bukan JSON" }, { status: 400 });
  }
  try {
    const r = await fetch(API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${key}`,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120_000),
    });
    const text = await r.text();
    return new Response(text, {
      status: r.status,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store",
      },
    });
  } catch (err) {
    return Response.json(
      { error: "API tidak terjangkau: " + String(err).slice(0, 120) },
      { status: 502 },
    );
  }
}
