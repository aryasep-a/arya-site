# Content facts inventory

> Extraction date: 2026-12-15. This file separates facts found in the previous repository from project details supplied by the rebuild brief. Do not turn unverified details into public claims or invent project URLs.

## Identity
- Name: Arya Septian Anggara. Preferred short name: Arya.
- Location: Tangerang, Indonesia (also expressed as Kota Tangerang in the rebuild brief).
- Role described in the previous site: independent developer.
- Previous site describes a self-taught learning/building path beginning in 2020. This is retained only as background, not as a quantified experience claim.
- Current positioning supplied in the rebuild brief: builds AI applications, bots, backends and self-hosted systems; designs prompts and orchestrates AI coding agents; builds websites for small businesses.

## Contact and public profiles found in the previous repository
- Email: aryasep.anggara@gmail.com (present in the previous QA script and Git commit author metadata).
- Telegram: https://t.me/aryaseptian (previous src/data/site.ts).
- GitHub: https://github.com/aryasep-a (previous src/data/site.ts).
- Instagram: https://instagram.com/aryasptn.a (previous src/data/site.ts).
- Discord: https://discord.com/users/1577937702148513914 (previous src/data/site.ts).
- WhatsApp: intentionally omitted per the current owner instruction. Do not add a WhatsApp link or TODO to the public site.
- Email is suitable for the contact section. Keep the other social links secondary; the brief asks not to show a wall of social icons.

## Existing public Kawi artifacts found in the previous repository
- Kawi source repository: https://github.com/aryasep-a/Kawi (verified in previous src/pages/kawi.astro).
- Model page: https://huggingface.co/KawiLM/kawi-tiny
- Dataset page: https://huggingface.co/datasets/KawiLM/kawi-corpus
- Previous site contained a dedicated Kawi dossier at /kawi. It is removed as part of the full visual rebuild; Kawi is now represented by one outbound card to its verified source repository.
- The previous site described Kawi as a 100M-parameter LLM experiment and documented a 14 December 2026 training snapshot. The old page explicitly said the tiny model is a pipeline-validation artifact, not the active Kawi-100M weights. Do not repeat historical training metrics as live status.
- Rebuild brief says Kawi has its own site and should appear only as one outbound-link card, not as the portfolio's main theme. No separate external Kawi website URL was found in the old page data, so do not invent one.

## Project inventory from the rebuild brief (not verified from the old repository)
These details are supplied by Arya. They may be used as editorial starting points, but repository links, screenshots, production state and implementation specifics must be verified before presenting them as independently evidenced claims.

### NEXORA AI — Personal AI Workspace
- Supplied stack: Next.js, TypeScript, Gemini, Groq, Docker, Nginx, VPS.
- Supplied live URL: https://ai.aryaseptian.my.id
- Supplied status: live.
- DNS for this subdomain must not be changed.
- GitHub repository was not found under the attempted public name aryasep-a/nexora-ai. Do not add a source-code link unless the correct repository URL is provided or verified.

### VelonUbot
- Supplied description: multi-tenant Telegram userbot SaaS, based on HazelUB, Kurigram, MongoDB, Oracle ARM64 VPS.
- Supplied status: running/in development; display as in development until confirmed.
- No verified public repository or live URL found under the attempted public name aryasep-a/velonubot. Do not invent a link.

### Lauca
- Supplied description: LLM-based AI model being designed.
- Supplied status: in progress.
- No verified public repository or public URL found under the attempted public name aryasep-a/lauca. Do not invent a link.

### website-ai
- Supplied description: AI companion chat website, Gemini API, memory and streaming.
- Supplied repository: https://github.com/aryasep-a/website-ai
- Repository lookup returned 404 for the connected GitHub account. Treat repository visibility/name as unverified and omit the source link until confirmed.
- No live URL supplied.

### Sambal Nusa
- A fictional UMKM food landing-page concept, explicitly a sample project rather than a real client engagement.
- No public URL or screenshot supplied. Do not imply it is a commissioned business or claim measurable results.

### Lab
- Small single-file HTML tools, including font conversion and QR creation.
- Present as a compact activity/log list. No verified individual public URLs supplied.

## Skills and working methods supplied in the rebuild brief
- Next.js, TypeScript, Tailwind CSS, Python, MongoDB, Docker, Nginx, Linux VPS, Vercel.
- LLM APIs: Gemini and Groq.
- Prompt engineering and orchestration of AI coding agents.
- Only list skills in a way that matches actual use; no proficiency percentages.

## Services and pricing
- Service: website creation for UMKM and small businesses.
- Price: TODO. No price supplied; never fabricate a package price.
- WhatsApp: intentionally excluded; do not request or publish a number.
- Process can be described as a proposed service workflow, not as an existing customer case study.

## Data that must not be fabricated
- Uptime, user counts, traffic, revenue, client count, testimonials, project outcomes, performance numbers, service prices, WhatsApp number, project repository URLs, screenshots, and any live status not independently checked.


## Branch audit and provenance (2026-12-15)

### Branches inspected
The repository branch search returned these 14 branches:
- `main`
- `backup-orphan-apis`
- `content/sync-kawi-session-4-2026-12-14`
- `fix/nav-cta-accent-accessibility-2026-12-14`
- `maintenance/vercel-single-source`
- `quiet-v10`
- `rebuild`
- `rebuild-v9`
- `redesign/arya-ios-macos-v3`
- `redesign/arya-portfolio-clean`
- `redesign/portfolio-v2-dec-2026`
- `redesign-terminal-v3`
- `redesign-v4`
- `redesign-v8`

The latest commit found on `main` is `db8fd837` (13 Dec 2026). The current `rebuild` preview is based on commit `541f7e5` (14 Dec 2026).

### Facts with branch-level sources

| Fact | Source branch and file | Resolution |
|---|---|---|
| Name: Arya Septian Anggara | `main`, `rebuild-v9`, `redesign/arya-ios-macos-v3`, `rebuild` READMEs and content files | Consistent. |
| Location: Tangerang, Indonesia | `main/src/data/i18n.ts`; `rebuild/src/content/site.ts` | Use the current precise wording: Kota Tangerang, Indonesia. |
| Self-taught / learning by building since 2020 | `main/src/data/i18n.ts`; `rebuild-v9/src/data/site.ts`; `redesign-terminal-v3/src/data/site.ts` | Historical background, not a claim of professional tenure. |
| Kawi model | `main/src/data/site.ts`, `main/src/pages/kawi.astro`; `rebuild-v9/src/data/site.ts`; `redesign-terminal-v3/src/data/site.ts`; `backup-orphan-apis/README.md` | Public Kawi source repository and Hugging Face artifacts are linked below. |
| Kawi dataset | `main/src/data/site.ts`; `rebuild-v9/src/data/site.ts`; `redesign-terminal-v3/src/data/site.ts` | Separate public dataset artifact. |
| Telegram bot work | `main/src/data/i18n.ts`; `redesign-terminal-v3/src/data/site.ts` | Historical/private work; no verified public source link. |
| Roblox tools | `main/src/data/i18n.ts`; `main/src/data/site.ts`; `rebuild-v9/src/data/site.ts` | Historical work; no verified public source link. |
| Kawi training infrastructure | `redesign-terminal-v3/src/data/site.ts` | Treat as part of Kawi's internal tooling, not a separate public product. |
| Email and social channels | `rebuild/src/content/site.ts`; `main/src/data/site.ts`; `fix/nav-cta-accent-accessibility-2026-12-14/src/data/site.ts`; `main/src/pages/kawi.astro` | Email, Telegram, GitHub, Instagram and Discord have direct source evidence. |
| X/Twitter handle | `fix/nav-cta-accent-accessibility-2026-12-14/src/data/site.ts`; `rebuild-v9/src/data/site.ts` | Present in those branches but absent from the latest `main/src/data/site.ts`; leave unpublished until reconfirmed. |

### Public links supported by the branch audit
- Kawi source: https://github.com/aryasep-a/Kawi — `main/src/pages/kawi.astro`.
- Kawi model artifact: https://huggingface.co/KawiLM/kawi-tiny — `main/src/data/site.ts` and `main/src/pages/kawi.astro`.
- Kawi dataset: https://huggingface.co/datasets/KawiLM/kawi-corpus — `main/src/data/site.ts` and `main/src/pages/kawi.astro`.
- Portfolio source: https://github.com/aryasep-a/arya-site — repository metadata and multiple branch READMEs.
- GitHub profile: https://github.com/aryasep-a — `main/src/data/site.ts`.
- Telegram: https://t.me/aryaseptian — `main/src/data/site.ts` and `main/src/pages/kawi.astro`.
- Instagram: https://instagram.com/aryasptn.a — `main/src/data/site.ts`.
- Discord: https://discord.com/users/1577937702148513914 — `main/src/data/site.ts`.
- Email: aryasep.anggara@gmail.com — `rebuild/src/content/site.ts`, `fix/nav-cta-accent-accessibility-2026-12-14/src/data/site.ts`, and older Kawi page source.

### Conflicting / historical Kawi measurements
Do not present these as current live metrics:
- `main/src/data/site.ts` and `main/src/pages/kawi.astro` record the later 14 Dec 2026 snapshot: 8,406 / 10,000 steps, 4.41B / 5.24B tokens, 2.3231 validation value, HumanEval 0.0 and corpus 11.67B.
- `rebuild-v9/src/data/site.ts` and `redesign-v8/src/pages/kawi.astro` record an earlier snapshot: 2,111 / 10,000 steps, 1.0159 bpb, and 2,000 SFT samples.
- `redesign-terminal-v3/src/data/site.ts` records a 7 Dec 2026 audit with corpus 11.73B, Python fertility 0.2983, 12 shards and 1.1043 bpb.
- `backup-orphan-apis/README.md` describes the separate Kawi 20M baseline checkpoint (21.7M parameters, 3.3B training tokens). It is not the same artifact as the 100M experiment.
- The latest main branch snapshot takes precedence for chronology, but the new portfolio intentionally avoids dynamic training counters and stale numerical claims.

### Old branches and retired implementation details
- `backup-orphan-apis` contains historical API experiments (`chat`, `demo`, `learn`) and older serverless behavior. Later `main` and `content/sync-kawi-session-4-2026-12-14` documentation state these endpoints were removed from production. Do not restore them as portfolio features.
- `maintenance/vercel-single-source`, `quiet-v10`, `rebuild-v9`, and the redesign branches document earlier Astro implementations and design experiments. They are historical evidence only; the new application is Next.js App Router on Vercel.
- `content/sync-kawi-session-4-2026-12-14` and `quiet-v10` document a single Vercel production host. The current `rebuild/DEPLOY.md` confirms Vercel-only deployment and warns not to change `ai.aryaseptian.my.id`.

### Additional notes already present in this file
The NEXORA AI, VelonUbot, Lauca, website-ai and Sambal Nusa descriptions above are retained as owner-supplied notes from a previous rebuild brief, not facts independently found in the older portfolio branches. They are deliberately not added to the selected-work list without stronger source/link confirmation.