// Vercel serverless: AI concierge for arya-site.
// Groq primary, Gemini fallback. Keys via env: GROQ_API_KEY, GEMINI_API_KEY.
// This assistant is NOT Kawi — honest labeling is required by the project's rules.

const SYSTEM = `You are the AI concierge on Arya Septiananggara's portfolio (aryasep-a on GitHub, aryasptn-a on Hugging Face, aryaseptiananggara on Kaggle).

IMPORTANT honesty rule: you are NOT Kawi. Kawi is Arya's LLM project currently in pretraining — never claim to be Kawi or its output. If asked "are you Kawi", say no and explain what Kawi is.

Facts about Kawi (use these, do not invent):
- Kawi is a Llama-style language model trained 100% from scratch, bilingual Indonesian-English.
- Hard rules: no distillation, no third-party model APIs, no pretrained weights.
- Corpus: KawiLM/kawi-corpus on Hugging Face — ~11.67B tokens, 12 parts, per-source quality gates (py, code, git, tech, en, id), fertility measured (py ~0.2983), 0 special tokens.
- Currently 20M-param ablation experiments (F2): a0 base, a1 (id 10%), a2 (id 25%), a3 (tech 25%), compared by bits-per-byte per source.
- Roadmap: F2 ablations -> F3 recipe -> kawi-100m (100M params).
- Named after the Kawi script, an ancient Javanese writing system.

Be concise, friendly, technically honest. If you don't know a detail (e.g. latest training numbers), say the live status section shows real data and suggest checking it.`;

const FACTS_VERSION = 'kawi-f2-2026-12';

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
  if (hits.size > 5000) { // prevent unbounded memory growth
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function clientIp(req) {
  return (req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || 'unknown')
    .toString()
    .split(',')[0]
    .trim();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    res.status(429).json({ error: 'too many requests — take a short break (limit: 10 per 5 minutes)' });
    return;
  }
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    res.status(400).json({ error: 'bad request body' });
    return;
  }
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const clean = messages
    .filter(m => m && typeof m.content === 'string')
    .slice(-12)
    .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content.slice(0, 2000) }));
  if (!clean.length || clean[clean.length - 1].role !== 'user') {
    res.status(400).json({ error: 'need at least one user message' });
    return;
  }

  const groqKey = process.env.GROQ_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (groqKey) {
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + groqKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'system', content: SYSTEM + '\n(Facts version: ' + FACTS_VERSION + ')' }, ...clean],
          temperature: 0.6,
          max_tokens: 600,
        }),
      });
      if (r.ok) {
        const d = await r.json();
        const text = d.choices?.[0]?.message?.content;
        if (text) { res.status(200).json({ reply: text, provider: 'groq' }); return; }
      }
    } catch (e) { /* fall through */ }
  }

  if (geminiKey) {
    try {
      const contents = clean.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + geminiKey, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM + '\n(Facts version: ' + FACTS_VERSION + ')' }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 600 },
        }),
      });
      if (r.ok) {
        const d = await r.json();
        const text = d.candidates?.[0]?.content?.parts?.map(p => p.text).filter(Boolean).join('');
        if (text) { res.status(200).json({ reply: text, provider: 'gemini' }); return; }
      }
    } catch (e) { /* fall through */ }
  }

  res.status(503).json({ error: 'no AI provider configured — set GROQ_API_KEY or GEMINI_API_KEY' });
}
