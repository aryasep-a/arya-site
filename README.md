# arya-site

Portfolio of **Arya Septian Anggara** (aryasep-a) — independent developer building [Kawi](https://github.com/aryasep-a/kawi), a bilingual Indonesian–English LLM trained 100% from scratch.

## Stack

- **Astro 7** static site (`src/`), zero-JS-per-default with one bundled client script
- **GSAP 3.15 + ScrollTrigger** — per-word hero reveal, card/timeline entrances
- **Lenis 1.3** — smooth scroll (anchors + ScrollTrigger integration)
- Self-hosted variable fonts (Inter Tight, JetBrains Mono) via Fontsource — no third-party font CDN
- `/api/chat` — serverless AI concierge (Groq `llama-3.3-70b-versatile` primary, Gemini `gemini-2.0-flash` fallback)
- Live status pulls real data from public GitHub APIs at visit time, with graceful "last known values" degradation

## Security

- CSP via meta tag (`script-src 'self'` — no inline scripts), plus security headers in `vercel.json`
  (nosniff, DENY framing, strict referrer, HSTS, permissions policy)
- Chat input: client + server length caps, `textContent` rendering (no HTML injection), server-side
  rate limit (10 req / 5 min / IP), provider keys never leave the server env
- All outbound links `rel="noopener noreferrer"`

## Env vars (Vercel)

| Var | Purpose |
|-----|---------|
| `GROQ_API_KEY` | concierge primary provider (free tier) |
| `GEMINI_API_KEY` | concierge fallback provider (free tier) |

## Honesty rules (deliberate, aligned with the Kawi project)

- The concierge is **not** Kawi — it never claims to be. Kawi is in pretraining.
- The concierge's system prompt carries pinned facts; anything else it says is labeled AI guesswork,
  and real numbers live in the live-status section sourced from public APIs.

## Dev

```bash
npm install
npm run dev    # localhost:4321
npm run build  # dist/
```
