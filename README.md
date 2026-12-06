# arya-site

Portfolio of **Arya Septian Anggara** (aryasep-a) — independent developer building [Kawi](https://github.com/aryasep-a/kawi), a bilingual Indonesian–English LLM trained 100% from scratch.

## Stack

- Static HTML/CSS/JS (no framework, no build step) — deployed on Vercel
- `/api/chat` — serverless AI concierge (Groq `llama-3.3-70b-versatile` primary, Gemini `gemini-2.0-flash` fallback)
- Live status section pulls real data from public GitHub APIs at visit time

## Env vars (Vercel)

| Var | Purpose |
|-----|---------|
| `GROQ_API_KEY` | concierge primary provider (free tier) |
| `GEMINI_API_KEY` | concierge fallback provider (free tier) |

## Honesty rules (deliberate, aligned with the Kawi project)

- The concierge is **not** Kawi — it never claims to be. Kawi is in pretraining.
- The concierge's system prompt carries pinned facts about Kawi; anything else it says is labeled as AI guesswork, and real numbers live in the live-status section sourced from public APIs.
