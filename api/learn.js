// "Support Kawi" — stores user corrections of the demo's output as training
// material candidates. Each submission = one .json file in the private repo
// aryasep-a/Kawi-learn (GitHub Contents API), folder pending/<date>/, marked
// "pending-review": nothing flows into any training pipeline before manual
// review + filtering.
// Hardening: strict origin check, per-IP rate limit, control-char strip,
// length caps, 8KB body cap.
const REPO = "aryasep-a/Kawi-learn";
const RATE = { limit: 5, windowMs: 3600_000 };
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < RATE.windowMs);
  if (arr.length >= RATE.limit) return true;
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) {
    // prune expired entries instead of wiping the table (a wipe would let a
    // burst of spam reset everyone's budget)
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE.windowMs)) hits.delete(k);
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

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "method not allowed" });
    return;
  }
  // Strict same-origin: exact host compare (parse, don't suffix-match — a
  // suffix match would accept attacker hosts like evil-aryaseptian.my.id).
  // The site's own fetch always sends Origin; missing Origin = non-browser → rejected.
  const origin = (req.headers.origin || "").toString();
  let originOk = false;
  try { originOk = new URL(origin).host === "aryaseptian.my.id"; } catch { originOk = false; }
  if (!originOk) {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  const len = parseInt(String(req.headers["content-length"] || "0"), 10);
  if (len > 8192) {
    res.status(413).json({ error: "payload too large" });
    return;
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const prompt = clean(body.prompt, 400);
    const kawiOutput = clean(body.kawiOutput, 1000);
    const correction = clean(body.correction, 1000);
    if (!prompt || !kawiOutput || !correction) {
      res.status(400).json({ error: "prompt, kawiOutput and correction are required" });
      return;
    }
    const ip = (req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "unknown").toString().split(",")[0].trim();
    if (rateLimited(ip)) {
      res.status(429).json({ error: "too many submissions — try again later (limit: 5 per hour)" });
      return;
    }
    const token = process.env.GH_LEARN_TOKEN;
    if (!token) {
      res.status(503).json({ error: "not configured" });
      return;
    }
    const ts = new Date().toISOString();
    const rand = Math.random().toString(36).slice(2, 8);
    const path = `pending/${ts.slice(0, 10)}/${ts}-${rand}.json`;
    const content = Buffer.from(
      JSON.stringify(
        { ts, prompt, kawi_output: kawiOutput, correction, status: "pending-review", source: "arya-site demo" },
        null,
        1
      ) + "\n"
    ).toString("base64");
    const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "arya-site-learn",
      },
      body: JSON.stringify({ message: `support-kawi (pending review): ${ts.slice(0, 10)} ${rand}`, content }),
    });
    if (!r.ok) {
      console.error("github put failed", r.status, (await r.text()).slice(0, 200));
      res.status(503).json({ error: "storage temporarily unavailable" });
      return;
    }
    const data = await r.json();
    res.status(200).json({ ok: true, path, html_url: data.content?.html_url || null });
  } catch (e) {
    console.error("learn error", e);
    res.status(400).json({ error: "invalid request body" });
  }
}
