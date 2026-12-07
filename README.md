# arya-site

Personal site of **Arya Septian Anggara** — independent engineer, documented in progress.
Live at [https://aryaseptian.my.id](https://aryaseptian.my.id).

The flagship piece: a **live demo of Kawi**, a bilingual Indonesian–English LLM trained 100%
from scratch (no pretrained weights, no distillation, no third-party model APIs), running
**numpy inference on a serverless function**. Visitors can also submit corrections of the
demo's output ("support kawi") — samples land in a private repo marked `pending-review`;
nothing enters any training pipeline without manual review.

## Stack

- **Astro** (static output) + a small amount of vanilla TypeScript — **~4 KB of JS** total.
  No GSAP, no Lenis, no animation libraries (they were removed in v4 on purpose).
- **Typography**: Satoshi (self-hosted, `public/fonts/`, preloaded) + JetBrains Mono for code.
- **Deployment**: Vercel. Static pages from `dist/`, Python + Node serverless functions in `api/`.
- Build version (`git SHA`) is stamped in the footer from `VERCEL_GIT_COMMIT_SHA`.

## Pages

`/` · `/work/` · `/work/kawi/` (project page with measured ablation results) · `/about/`
(timeline 2020–2026, including failures) · `/contact/`. Stale legacy routes
(`/kawi-labs`, `/tokenizer-lab`, …) are 301-redirected.

## Live Kawi demo

- **Model**: [KawiLM/kawi-20m-ckpt-a0](https://huggingface.co/KawiLM/kawi-20m-ckpt-a0) —
  21.7M-param (checkpoint a0, baseline of the ablation series) Llama-style model (RMSNorm, RoPE, SwiGLU, GQA, tied embeddings), F2 ablation
  baseline, 3.3B training tokens. Public and downloadable — verified, not just claimed.
- **F3 gates (2026-12-07)**: FIM 0.5 kept (a5), data annealing rejected (a6, 3.0227 vs a0 2.9755),
  All F3 gates are measured (2026-12-07): FIM 0.5 kept (a5), data annealing rejected (a6),
  context gate rejected 2048 (a4) — 100M stays at seq 1024; 20M throughput measured 84.5k–90k tok/s on 2× T4.
  Final 100M recipe: a3 mix + FIM 0.5 + seq 1024, no annealing.
- **Path**: fp16 numpy weights in the HF repo → cold-start download on the function →
  `api/demo.py` runs a pure-numpy forward (verified against PyTorch to 1e-5).
- **Honesty note**: a 20M base model produces word salad most of the time. The page says so.
  The demo exists to exercise the full pipeline, not to impress.

## AI concierge (`/api/chat.js`)

A 4-provider fallback chain — Groq → Gemini → Plugsky → OpenRouter — all keys via env vars.
This assistant is **not Kawi** and says so when asked. Hardening: same-origin enforcement
(missing `Origin` is rejected), 8 KB body cap, in-memory rate limit (10 req / 5 min / IP,
best-effort on serverless), markdown-safe rendering on the client (escaped + whitelist).
The same-origin + rate-limit treatment now covers **all three endpoints** — `demo.py` included
(audit2: origin check, 30 runs / 5 min, 64-token output cap).

## Environment variables

| Var | Used by |
| --- | --- |
| `GROQ_API_KEY`, `GROQ_MODEL` | chat.js (primary) |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | chat.js (fallback 1) |
| `PLUGSKY_API_KEY`, `PLUGSKY_MODEL` | chat.js (fallback 2) |
| `OPENROUTER_API_KEY`, `OPENROUTER_MODEL` | chat.js (fallback 3) |
| `HF_TOKEN` | demo.py (cold-start model download) |
| `GH_LEARN_TOKEN` | learn.js (writes correction samples to a private repo) |

## Security

- CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS
  (`includeSubDomains`) and
  immutable caching for hashed assets are served as **headers** via `vercel.json`.
- Input is rendered with `textContent`; LLM output goes through an escaped, whitelisted
  markdown renderer. No raw HTML from any user or model content.
- `/.well-known/security.txt` is published.

## Development

```bash
npm install
npm run dev       # local dev server
npm run build     # static build to dist/
npx astro check   # type check
```

Node 22.23+ (see `.nvmrc`). Deploy happens on push to `main` via Vercel.

## Repo

Issues and PRs are welcome. Note: development is assistant-assisted — all commits are made
under Arya's direction and review.
