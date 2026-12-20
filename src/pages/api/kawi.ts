// Proxy chat API Kawi-100M. The API key stays server-side in Vercel.
const API_URL = "https://kawi-api.aryaseptian.my.id/v1/chat/completions";

export const prerender = false;

export async function POST({ request }: { request: Request }): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "body bukan JSON" }, { status: 400 });
  }

  const key = process.env.KAWI_API_KEY;
  if (!key) {
    return Response.json(
      { error: "KAWI_API_KEY belum diset di environment. Demo fallback ke mode in-browser." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + key,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120_000),
    });
    const responseText = await response.text();
    return new Response(responseText, {
      status: response.status,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store",
      },
    });
  } catch (error) {
    return Response.json(
      { error: `API tidak terjangkau: ${String(error).slice(0, 120)}` },
      { status: 502 },
    );
  }
}
