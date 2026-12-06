// "Support Kawi" — stores user corrections of the demo's output as training
// material candidates. Each submission = one .jsonl sample file in the private
// repo aryasep-a/kawi-learn (via GitHub Contents API), marked "pending-review":
// nothing flows into any training pipeline before manual review + filtering.
// Hardening: per-IP rate limit, control-char strip, length caps, origin check.
const REPO = "aryasep-a/kawi-learn";

const json = (obj, code = 200) => ({
  statusCode: code,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(obj),
});

// best-effort in-memory limiter (serverless instances may reset it; the
// hard guarantee is the manual review gate before anything enters training)
const hits = new Map();
const RATE = { limit: 5, windowMs: 3600_000 };

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs);
  if (arr.length >= RATE.limit) return true;
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) {
    // prune expired entries instead of wiping the table (a wipe would let a
    // burst of spam reset everyone's budget)
    const now2 = Date.now();
    for (const [k, v] of hits) if (v.every((t) => now2 - t >= RATE.windowMs)) hits.delete(k);
    if (hits.size > 20000) hits.clear();
  }
  return false;
}

function clean(s, max) {
  return String(s || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, max);
}

export default async function handler(request) {
  if (request.method === "OPTIONS") return { statusCode: 204, headers: { "Access-Control-Allow-Origin": "https://aryaseptian.my.id", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" } };
  if (origin === undefined || origin === null || !origin.endsWith("aryaseptian.my.id")) {
    return json({ error: "forbidden" }, 403);
  }
  try {
    const raw = request.body;
    const body = typeof raw === "object" && raw !== null ? raw : JSON.parse(raw || "{}");
    const prompt = clean(body.prompt, 400);
    const kawiOutput = clean(body.kawiOutput, 1000);
    const correction = clean(body.correction, 1000);
    if (!prompt || !kawiOutput || !correction) {
      return json({ error: "prompt, kawiOutput and correction are required" }, 400);
    }
    const ip = (request.headers?.["x-forwarded-for"] || "unknown").split(",")[0].trim();
    if (rateLimited(ip)) return json({ error: "too many submissions — try again later" }, 429);

    const token = process.env.GH_LEARN_TOKEN;
    if (!token) return json({ error: "not configured" }, 503);

    const ts = new Date().toISOString();
    const rand = Math.random().toString(36).slice(2, 8);
    const path = `pending/${ts.slice(0, 10)}/${ts}-${rand}.json`;
    const content = Buffer.from(
      JSON.stringify({ ts, ip_hash: undefined, prompt, kawi_output: kawiOutput, correction, status: "pending-review", source: "arya-site demo" }, null, 1) + "\n"
    ).toString("base64");

    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "arya-site-learn",
      },
      body: JSON.stringify({
        message: `support-kawi (pending review): ${ts.slice(0, 10)} ${rand}`,
        content,
      }),
    });
    if (!res.ok) {
      const t = await res.text();
      console.error("github put failed", res.status, t.slice(0, 200));
      return json({ error: "storage temporarily unavailable" }, 503);
    }
    const data = await res.json();
    return json({ ok: true, path: path, html_url: data.content?.html_url || null });
  } catch (e) {
    console.error("learn error", e);
    return json({ error: "storage temporarily unavailable" }, 503);
  }
}
