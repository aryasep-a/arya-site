// "Support Kawi" — stores user corrections of the demo's output as training
// material. Each submission = one .jsonl sample file in the private repo
// aryasep-a/kawi-learn (via GitHub Contents API). No third-party AI APIs.
const REPO = "aryasep-a/kawi-learn";

const json = (obj, code = 200) => ({
  statusCode: code,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(obj),
});

export default async function handler(request) {
  if (request.method === "OPTIONS") return { statusCode: 204, headers: { "Access-Control-Allow-Origin": "https://aryaseptian.my.id", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" } };
  try {
    const raw = request.body;
    const body = typeof raw === "object" && raw !== null ? raw : JSON.parse(raw || "{}");
    const prompt = String(body.prompt || "").slice(0, 400);
    const kawiOutput = String(body.kawiOutput || "").slice(0, 1000);
    const correction = String(body.correction || "").slice(0, 1000);
    if (!prompt || !kawiOutput || !correction) {
      return json({ error: "prompt, kawiOutput and correction are required" }, 400);
    }
    const token = process.env.GH_LEARN_TOKEN;
    if (!token) return json({ error: "not configured" }, 503);

    const ts = new Date().toISOString();
    const rand = Math.random().toString(36).slice(2, 8);
    const path = `samples/${ts.slice(0, 10)}/${ts}-${rand}.json`;
    const content = Buffer.from(
      JSON.stringify({ ts, prompt, kawi_output: kawiOutput, correction, source: "arya-site demo" }, null, 1) + "\n"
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
        message: `support-kawi: sample ${ts.slice(0, 10)} ${rand}`,
        content,
      }),
    });
    if (!res.ok) {
      const t = await res.text();
      console.error("github put failed", res.status, t.slice(0, 200));
      return json({ error: "storage temporarily unavailable" }, 503);
    }
    const data = await res.json();
    return json({ ok: true, path: path, total: null, html_url: data.content?.html_url || null });
  } catch (e) {
    console.error("learn error", e);
    return json({ error: "storage temporarily unavailable" }, 503);
  }
}
