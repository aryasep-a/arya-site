// Vercel serverless: AI concierge for arya-site.
// Provider chain: Groq (primary) -> Gemini -> Plugsky -> OpenRouter (free models).
// All keys via env vars — never hardcoded. This assistant is NOT Kawi (honesty rule).
//
// Env vars:
//   GROQ_API_KEY, GROQ_MODEL (default: openai/gpt-oss-120b)
//   GEMINI_API_KEY, GEMINI_MODEL (default: gemini-flash-latest)
//   PLUGSKY_API_KEY, PLUGSKY_MODEL (default: plugsky-micro)
//   OPENROUTER_API_KEY, OPENROUTER_MODEL (default: google/gemma-4-31b-it:free)

const UPSTREAM_TIMEOUT_MS = 12000;

const FACTS = [
  'Arya Septian Anggara (aryasep-a on GitHub; the model artifacts live under the KawiLM org on Hugging Face) is an independent developer.',
  'Kawi is a Llama-style language model trained 100% from scratch, bilingual Indonesian-English.',
  'Hard rules: no distillation, no third-party model APIs, no pretrained weights.',
  'Corpus: KawiLM/kawi-corpus on Hugging Face — ~11.73B tokens, 12 shards, per-source quality gates (py, code, git, tech, en, id), measured py fertility 0.2983, 0 special tokens.',
  'Current phase: F2 data-mix ablations at 20M params are complete (2026-12-07) — a0 baseline, a1 (id 10%), a2 (id 25%), a3 (tech 25%). Best run: a3, val loss 2.8965, overall bpb 1.1043, with id/code/git all at their best and English costing only 0.015. Final 100M data mix is decided in F3; the a3 recipe is the leading candidate.',
  'F3 recipe gates — ALL MEASURED (2026-12-07): FIM 0.5 passes (a5-fim0, no left-to-right regression) — kept; data annealing (en/py-only final 10%) fails (a6-anneal, final val 3.0227 vs a0 2.9755) — rejected; context gate fails (a4-seq2048: bpb 1.1530 vs a0 1.1283, every source worse, tok_s −6%) — 100M stays at seq 1024. FINAL 100M recipe: a3 mix (tech 25%), FIM 0.5, seq 1024, no annealing. Measured T4 throughput at 20M: 84.5k-90k tok/s on 2xT4 → 100M (5.2B tokens) ≈ 48-72 GPU-hours ≈ 2-3 weeks at 30h/week.',
  'Named after the Kawi script, an ancient Javanese writing system.',
  'Release plan for the current repo (finalized 2026-12-07): v0.5.0 = Kawi-100M Base; v1.0.0 = 100M Base + Instruct (SFT) with the current eval gates, as measured; v1.5.0 = a second recipe attempting a satisfying pass, with measured seed noise as the significance bar (if it does not pass, v1.0 stays the honest final of the 100M era). After v1.5 the story of this repo ends; the next era (300/500M params, new corpus, new recipe, new tokenizer budget) moves to a new repository, Kawi2, with versioning restarted.',
].join(' ');

const SYSTEM = `You are the AI concierge on Arya Septian Anggara's portfolio site.

HONESTY RULES (strict):
- You are NOT Kawi and must never claim to be Kawi or its output. Kawi is Arya's LLM project, still in pretraining. If asked "are you Kawi", say no and explain what Kawi is.
- If you don't know a current detail (e.g. today's training numbers), say the live status section on the page has real data and suggest checking it. Never invent metrics.

Facts about Kawi (use only these): ${FACTS}

Be concise, friendly, technically honest.`;

// --- in-memory rate limit: 10 requests / 5 min / IP (best-effort on serverless) ---
const WINDOW_MS = 5 * 60 * 1000;
const LIMIT = 10;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (arr.length >= LIMIT) return true;
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function clientIp(req) {
  // do not merge missing IPs into a shared bucket
  const raw = (req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim();
  return raw || null;
}

// Same-origin guard: only same-site requests. A missing Origin header means a
// non-browser client (curl/script) — rejected, since the site's own fetch
// always sends Origin. This closes the "omit the header" bypass.
function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  try {
    return new URL(origin).host === 'aryaseptian.my.id';
  } catch {
    return false;
  }
}

async function fetchJson(url, options) {
  const r = await fetch(url, { ...options, signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) });
  if (!r.ok) throw new Error('upstream ' + r.status);
  return r.json();
}

// --- providers: each returns a reply string or throws ---
async function askGroq(key, model, messages) {
  const d = await fetchJson('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: SYSTEM }, ...messages],
      temperature: 0.6,
      max_tokens: 1024, // gpt-oss models are reasoning models: give room for reasoning + answer
    }),
  });
  const msg = d.choices?.[0]?.message;
  const text = msg?.content?.trim();
  if (!text) throw new Error('groq empty reply');
  return text;
}

async function askGemini(key, model, messages) {
  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));
  const d = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, // key in header, not query string
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents,
      generationConfig: { temperature: 0.6, maxOutputTokens: 1024 },
    }),
  });
  const text = d.candidates?.[0]?.content?.parts?.map((p) => p.text).filter(Boolean).join('').trim();
  if (!text) throw new Error('gemini empty reply');
  return text;
}

async function askPlugsky(key, model, messages) {
  const d = await fetchJson('https://api.plugsky.com/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: SYSTEM }, ...messages], temperature: 0.6, max_tokens: 700 }),
  });
  const text = d.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('plugsky empty reply');
  return text;
}

async function askOpenRouter(key, model, messages) {
  const d = await fetchJson('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: SYSTEM }, ...messages], temperature: 0.6, max_tokens: 700 }),
  });
  const text = d.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('openrouter empty reply');
  return text;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  if (!originAllowed(req)) {
    res.status(403).json({ error: 'forbidden' });
    return;
  }
  const ip = clientIp(req);
  if (ip && rateLimited(ip)) {
    res.status(429).json({ error: 'too many requests — take a short break (limit: 10 per 5 minutes)' });
    return;
  }

  let body;
  // body-size cap: the client maxlength=500 is advisory; curl bypasses it.
  const len = parseInt(String(req.headers['content-length'] || '0'), 10);
  if (len > 8192) {
    res.status(413).json({ error: 'payload too large' });
    return;
  }
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    res.status(400).json({ error: 'bad request body' });
    return;
  }
  if (!body || typeof body !== 'object') {
    res.status(400).json({ error: 'bad request body' });
    return;
  }
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const clean = messages
    .filter((m) => m && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content.slice(0, 2000) }));
  if (!clean.length || clean[clean.length - 1].role !== 'user') {
    res.status(400).json({ error: 'need at least one user message' });
    return;
  }

  const chain = [];
  if (process.env.GROQ_API_KEY) chain.push(['groq', () => askGroq(process.env.GROQ_API_KEY, process.env.GROQ_MODEL || 'openai/gpt-oss-120b', clean)]);
  if (process.env.GEMINI_API_KEY) chain.push(['gemini', () => askGemini(process.env.GEMINI_API_KEY, process.env.GEMINI_MODEL || 'gemini-flash-latest', clean)]);
  if (process.env.PLUGSKY_API_KEY) chain.push(['plugsky', () => askPlugsky(process.env.PLUGSKY_API_KEY, process.env.PLUGSKY_MODEL || 'plugsky-micro', clean)]);
  if (process.env.OPENROUTER_API_KEY) chain.push(['openrouter', () => askOpenRouter(process.env.OPENROUTER_API_KEY, process.env.OPENROUTER_MODEL || 'google/gemma-4-31b-it:free', clean)]);

  if (!chain.length) {
    res.status(503).json({ error: 'AI service is temporarily unavailable — please try again later' });
    return;
  }

  for (const [name, fn] of chain) {
    try {
      const reply = await fn();
      res.status(200).json({ reply, provider: name });
      return;
    } catch (e) {
      console.error('[chat]', name, 'failed:', e && e.message); // server-side log only
    }
  }

  // generic message to clients — no env var names, no upstream detail leakage
  res.status(503).json({ error: 'AI service is temporarily unavailable — please try again later' });
}
