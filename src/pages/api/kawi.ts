// Server-side proxy for the Kawi inference endpoint. Never send this key to the browser.
const API_URL = "https://kawi-api.aryaseptian.my.id/v1/chat/completions";
export const prerender = false;

type Message = { role: "system" | "user" | "assistant"; content: string };
function jsonError(message: string, status: number): Response {
  return Response.json({ error: message }, { status, headers: { "cache-control": "no-store" } });
}
function isAllowedBrowserOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  return (!origin || origin === new URL(request.url).origin) && fetchSite !== "cross-site";
}

function validString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}

export async function POST({ request }: { request: Request }): Promise<Response> {
  if (!isAllowedBrowserOrigin(request)) return jsonError("Origin request tidak diizinkan.", 403);
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return jsonError("Body tidak dapat dibaca.", 400);
  }
  if (raw.length > 16_000) return jsonError("Payload terlalu besar.", 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return jsonError("Body harus berupa JSON yang valid.", 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return jsonError("Payload tidak valid.", 400);

  const input = body as Record<string, unknown>;
  const mode = input.mode;
  if (mode !== "instruct" && mode !== "base")
    return jsonError("Mode harus instruct atau base.", 400);

  const maxTokens = input.max_tokens === undefined ? 192 : input.max_tokens;
  const temperature = input.temperature === undefined ? 0.5 : input.temperature;
  if (!Number.isInteger(maxTokens) || (maxTokens as number) < 1 || (maxTokens as number) > 512) {
    return jsonError("max_tokens harus berupa integer 1 sampai 512.", 400);
  }
  if (
    typeof temperature !== "number" ||
    !Number.isFinite(temperature) ||
    temperature < 0 ||
    temperature > 1.5
  ) {
    return jsonError("temperature harus berada pada rentang 0 sampai 1.5.", 400);
  }

  let payload: Record<string, unknown>;
  if (mode === "instruct") {
    if (!Array.isArray(input.messages) || input.messages.length < 1 || input.messages.length > 12) {
      return jsonError("Instruct memerlukan 1 sampai 12 messages.", 400);
    }
    const messages: Message[] = [];
    for (const item of input.messages) {
      if (!item || typeof item !== "object" || Array.isArray(item))
        return jsonError("Format message tidak valid.", 400);
      const message = item as Record<string, unknown>;
      if (
        (message.role !== "system" && message.role !== "user" && message.role !== "assistant") ||
        !validString(message.content, 4_000)
      )
        return jsonError("Role atau isi message tidak valid.", 400);
      messages.push({ role: message.role, content: message.content.trim() });
    }
    if (messages[messages.length - 1]?.role !== "user")
      return jsonError("Message terakhir harus berasal dari user.", 400);
    payload = { mode, messages, max_tokens: maxTokens, temperature, repeat_penalty: 1.1 };
  } else {
    if (!validString(input.prompt, 4_000))
      return jsonError("Mode Base memerlukan prompt 1 sampai 4.000 karakter.", 400);
    const prompt = input.prompt.trim();
    payload = {
      mode,
      prompt,
      messages: [{ role: "user", content: prompt }],
      max_tokens: maxTokens,
      temperature,
      repeat_penalty: 1.08,
    };
  }

  const key = process.env.KAWI_API_KEY;
  if (!key?.trim())
    return jsonError("Inference server belum dikonfigurasi. Gunakan Offline Replay.", 503);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer " + key },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok)
      return jsonError("Inference upstream tidak tersedia (HTTP " + response.status + ").", 502);
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || Array.isArray(result))
      return jsonError("Respons inference tidak valid.", 502);
    return Response.json(result, {
      status: 200,
      headers: { "cache-control": "no-store", "x-content-type-options": "nosniff" },
    });
  } catch {
    return jsonError("Inference server tidak dapat dihubungi atau melewati batas waktu.", 502);
  }
}

export function ALL(): Response {
  return new Response(null, {
    status: 405,
    headers: { allow: "POST", "cache-control": "no-store" },
  });
}
