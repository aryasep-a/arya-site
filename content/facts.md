# Content facts inventory

> Audit date: 15 December 2026 (WIB). This file is the factual source of truth for the portfolio rebuild. A dated snapshot is never described as live telemetry.

## Identity
- Full name: Arya Septian Anggara. Short name: Arya.
- Location: Kota Tangerang, Indonesia.
- Public positioning supported by portfolio history: independent / self-taught developer who learns by building and takes end-to-end responsibility for projects.
- Older portfolio copy records a self-taught learning path beginning in 2020. This is personal learning history, not professional tenure or years of paid experience.
- Current owner brief positions Arya as a builder of websites, bots, backend systems, tools/scripts and AI/LLM experiments, and as someone who designs prompts and directs AI coding agents.

## Contact and public profiles
These links were present in previous portfolio source files and are retained as the last verified portfolio contact data:
- Email: owner-confirmed contact; copied on demand via the clipboard control. The address is not rendered as page text, linked with mailto, or included in JSON-LD.
- Telegram: https://t.me/aryaseptian (rebuild/src/content/site.ts and main/src/data/site.ts).
- GitHub: https://github.com/aryasep-a.
- Instagram: https://instagram.com/aryasptn.a.
- Discord: https://discord.com/users/1577937702148513914.
- X/Twitter: https://x.com/aryaanggara0, handle dikonfirmasi langsung oleh pemilik pada 15 Desember 2026.
- WhatsApp: explicitly excluded by owner instruction. Do not add.
- Preferred contact order: Telegram, then email, then GitHub and other verified profiles.

## Selected work: exactly three case files

### 01 — Kawi
- Source repository: https://github.com/aryasep-a/Kawi (public; default branch main).
- Hugging Face organization: https://huggingface.co/KawiLM. Its profile describes from-scratch bilingual Indonesian-English language models, with no pretrained weights and no distillation.
- Public validation checkpoint: https://huggingface.co/KawiLM/kawi-tiny.
- The kawi-tiny model card explicitly identifies it as a 2,146,624-parameter pipeline-validation checkpoint, not a usable language model. It validates corpus → tokenizer → DDP training on free Kaggle GPUs → evaluation → export. Do not describe kawi-tiny as the active 100M model.
- Active 100M experiment: a bilingual Indonesian-English decoder-only language model built from scratch in PyTorch.
- Architecture documented in docs/architecture.md and src/kawi/model/config.py: Llama-style decoder-only design using RMSNorm, RoPE, SwiGLU and grouped-query attention (GQA).
- The repository includes its own model, byte-level BPE tokenizer (32,000 vocabulary), data pipeline, pretraining, evaluation and export tooling.
- Latest documented training report in README.md, CHANGELOG.md, docs/architecture.md and docs/release-runbook.md is dated 14 December 2026, session 4: 8,406 / 10,000 steps (84.06%), approximately 4.41B / 5.24B tokens, reported validation loss 2.3231.
- This is a dated report, not live telemetry. Session 4 stopped at its time budget after the weekly Kaggle GPU quota was exhausted, not due to a training error. The next session was planned after the quota reset on 20 December 2026. Do not present this estimate or plan as a completed event.
- The 100M checkpoint repository KawiLM/kawi-100m-ckpt is private and cannot be independently inspected from public artifacts. Public release of the 100M base model is not confirmed.
- SFT v3 converter exists, but final SFT dataset assembly/preprocessing, fine-tuning and Instruct evaluation are not documented as complete.
- Verified technical areas in code: Python, PyTorch, decoder-only model implementation, BPE tokenization, data cleaning/filtering/deduplication, decontamination, fill-in-the-middle (FIM), data sharding, distributed pretraining, evaluation (bits-per-byte, code and multiple-choice tasks), checkpointing, ONNX export and automated tests.
- Relevant files inspected: README.md, CHANGELOG.md, pyproject.toml, docs/architecture.md, docs/release-runbook.md, docs/experiments/f2-ablation.md, src/kawi/model/config.py, src/kawi/tokenizer.py, src/kawi/data/sources.py, src/kawi/train.py, src/kawi/eval/, scripts/export_onnx.py and tests/.
- Portfolio wording: “model bahasa bilingual yang dibangun dari nol; eksperimen 100M masih dalam tahap pretraining pada snapshot terakhir”, not “model 100M sudah dirilis”.

### 02 — kawi-corpus
- Public dataset: https://huggingface.co/datasets/KawiLM/kawi-corpus.
- Dataset author/namespace: KawiLM; dataset is public.
- Hugging Face metadata checked 15 December 2026: revision SHA f83d538103975aa626eb88ad3b59c466d5c4fdc0; last modified 12 December 2026.
- Dataset card reports 11,729,405,914 tokens (train + validation) across 12 primary pretraining parts, 12,090,720 documents and 44.45 GB raw text.
- Two additional FIM-0 ablation-control parts (pynf-p00, codenf-p00, approximately 2.4B tokens) are published for reproducibility and are not part of the 100M pretraining mix.
- Format: binary uint16 token shards with BOS/EOS wrapping; tokenizer files are also published in the dataset repository.
- Pipeline documented by the dataset card and Kawi source: upstream datasets → filtering/cleaning → deduplication → decontamination → FIM transformation for code → tokenization → sharding.
- Upstream sources named by the dataset card: BigCode StarCoderData, Python-Edu, SmolLM/FineWeb-Edu, FineWeb-2 Indonesian, Indonesian Wikipedia and technical Stack Exchange data.
- Compilation license: ODC-By 1.0. The card also documents upstream-specific attribution/share-alike and gated-source terms. Do not imply all underlying data has one uniform license.
- Dataset card says per-document provenance was preserved and directs removal requests to Kawi GitHub issues.
- Verified Hub metadata (15 December 2026): public visibility, ODC-By license, languages English/Indonesian/code, 228 downloads at lookup time, 0 likes and approximately 28.28 GB stored. Downloads/likes/storage are volatile and should not be portfolio brag metrics.
- Evidence: dataset card README, file listing (shard files and tokenizer assets), src/kawi/data/sources.py and docs/release-runbook.md.
- Treat kawi-corpus as a separate dataset case file supporting Kawi, not as a separate language model.

### 03 — Arya Portfolio Website
- Repository: https://github.com/aryasep-a/arya-site.
- Website/domain: https://aryaseptian.my.id.
- Hosting target: Vercel only, per owner instruction and current deployment documentation.
- Repository default branch: main; rebuild work branch: rebuild.
- Current rebuild stack: Next.js App Router, TypeScript, React, Tailwind CSS, Motion and Playwright; fonts use next/font.
- Current branch contains a Next.js App Router implementation, typed content modules, inline SVG architecture diagrams, terminal/status components, theme toggle, command palette, SEO metadata, sitemap/robots, Open Graph image and Playwright tests.
- Portfolio is under active rebuild. Do not claim the new design is production-deployed until a Vercel production deployment is verified.
- PR #6 preview READY on 14 December 2026 belongs to the older Astro branch maintenance/vercel-single-source, not proof that the current Next.js rebuild branch is deployed.
- Intended audiences: prospective small-business website clients and developers/recruiters.
- Verified source link: GitHub repository. No new production deployment URL for the rebuild has been confirmed.

## Historical experience (skills context only)
These appear in older portfolio branch content. They are not current active projects and must not be presented as live/maintained products:
- Telegram bot and music-bot development: older portfolio copy describes Python, Pyrogram/Telethon, MongoDB, PostgreSQL and VPS operations, with a claim of roughly two years of running a music bot. No public source repository was verified. Keep only as historical experience if useful; do not create a project case file or claim it is currently running.
- Roblox map tools/UI: older portfolio copy describes Lua tools/UI (music, emote, settings, home and loading screens). No public source link was verified. Keep Lua/game-tool scripting as historical experience only if needed.
- Small single-file HTML utilities (font conversion and QR creation) are mentioned in rebuild content, but no individually verified public links were found. Do not make them selected work or claim current maintenance.
- Retired music bots, Roblox tools and old private experiments must not be shown as active projects.

## Skill inventory: skills, not vendor/API names
Only list these when relevant and supported by evidence:
- Web development: HTML, CSS, JavaScript, React, Next.js, TypeScript, Tailwind CSS, Astro (historical portfolio versions), responsive UI, metadata/SEO, accessibility and browser testing.
- Python software development: supported by Kawi code and older bot-development content.
- Machine-learning systems: PyTorch, decoder-only transformer architecture, tokenizer/BPE, pretraining workflows, data preparation, model evaluation and ONNX export.
- Data engineering for language-model training: data source integration, cleaning, filtering, deduplication, decontamination, FIM processing, sharding and dataset documentation.
- Backend and infrastructure (historical/portfolio code evidence): MongoDB, PostgreSQL, Linux VPS, Docker and Nginx appear in older project/site skill content. Do not imply all are used in the current three selected projects unless a current repository proves it.
- API integration is a software-development capability, not “Gemini API” or “Groq API” as a skill label. Gemini/Groq are vendor services/tools, not standalone skills.
- Prompt engineering and AI coding-agent orchestration are current owner-stated working methods. Phrase them as methods, not programming languages or infrastructure skills.
- Do not use proficiency percentages or imply expertise level without evidence.

## Services
- Service offered: website creation for UMKM and small businesses, including landing pages, business profile websites and product catalog pages.
- Process in current content: clarify needs and scope → design/build responsive site → test and hand over deployment.
- Price: TODO. No price was supplied.
- Do not invent client counts, testimonials, conversion results or delivery guarantees.

## Branch / PR audit and provenance

### All branches returned by GitHub
1. backup-orphan-apis
2. content/sync-kawi-session-4-2026-12-14
3. fix/nav-cta-accent-accessibility-2026-12-14
4. main
5. maintenance/vercel-single-source
6. quiet-v10
7. rebuild
8. rebuild-v9
9. redesign/arya-ios-macos-v3
10. redesign/arya-portfolio-clean
11. redesign/portfolio-v2-dec-2026
12. redesign-terminal-v3
13. redesign-v4
14. redesign-v8

The rebuild branch head at audit time was b035137ce9fef593a226430896e83d2e494eeaa1. The previous facts.md cited a different rebuild head (541f7e5); that reference was incorrect and is superseded by the branch listing.

### Pull requests reviewed
- PR #1, “Redesign portfolio and sync Kawi session 4 status” (content/sync-kawi-session-4-2026-12-14): records Kawi snapshot values and earlier portfolio content. Its description says Vercel Preview was READY and /, /kawi, /sitemap.xml returned HTTP 200 at that time.
- PR #2: navigation/CTA accessibility fix; historical branch.
- PR #3 and #4: redesign attempts explicitly superseded by PR #5.
- PR #5, “Portfolio redesign: iOS × macOS, Dynamic Island, accessibility and QA”: merged into main; historical Astro design, not the requested new design.
- PR #6, “Consolidate portfolio UI and Vercel deployment”: open at audit time, base main, head maintenance/vercel-single-source, 14 commits. Vercel reported an initial free-plan deployment-rate-limit error, then a Preview deployment was reported READY on 14 December 2026. PR #6 describes Astro/Node 22 and Vercel-only deployment. It is not the Next.js rebuild branch.

### Key branch content differences
- main/src/data/site.ts contains older project links (Kawi model, Kawi corpus, portfolio source), skill categories and public social links. It does not include a public email in that current data file.
- content/sync-kawi-session-4-2026-12-14/src/data/site.ts and fix/nav-cta-accent-accessibility-2026-12-14/src/data/site.ts retain the same Kawi/corpus/portfolio links and older Telegram, Instagram, X and Discord contacts. X is absent from latest main and rebuild content.
- rebuild/src/content/site.ts contains current identity, email, Telegram, GitHub, Instagram and Discord, plus skill categories and service packages.
- rebuild/src/content/projects.ts contains the three intended active case files plus historical Telegram Music Bot and Roblox Map Tools. Those historical entries are excluded from public selected work by owner instruction. A small HTML utility log has no independently verified links and is not part of the three selected works.
- Older redesign branches include older copy and historical skill/project lists. They are evidence for past experience, not current active status.
- backup-orphan-apis contains retired API experiments. Later branch documentation treats these endpoints as historical/removed; do not restore them as current features.
- maintenance/vercel-single-source and PR #6 document Vercel as the only hosting target. GitHub Pages is historical and must not be used.

### Conflict resolution
- For identity and contact data, use rebuild/src/content/site.ts as the most recent structured source; treat X/Twitter as unconfirmed because it is missing there.
- For Kawi status, prefer the Kawi repository current main README, CHANGELOG and release runbook (dated 14 December 2026) over older portfolio counters.
- For corpus figures, prefer the current Hugging Face dataset card: 11.729B train+validation tokens, not old 11.67B train-only shorthand or rounded figures without context.
- For the model link, describe kawi-tiny as a small pipeline-validation checkpoint, not the active 100M checkpoint.
- For active portfolio work, follow owner scope: Kawi, kawi-corpus and Arya Portfolio only.

## Explicitly excluded claims
Do not publish:
- NEXORA AI, VelonUbot, Lauca, website-ai or Sambal Nusa as selected work: previous content inventory listed these as owner-supplied notes, but their project status/source links were not independently verified in this audit.
- A public Kawi-100M release, completed pretraining, completed SFT, or live Kawi training metrics.
- Current availability/uptime of retired bots or Roblox tools.
- Gemini API, Groq API or other vendor API names as standalone skills.
- User counts, traffic, uptime, revenue, client counts, testimonials, measured business outcomes, service prices or invented metrics.
- Any unverified social handle or project URL.


### Branch inventory: tree and recent history
A recursive Git tree and the latest six commits were inspected for all 14 branches. File counts below refer to tracked blob files in each branch at audit time, not generated build output.

| Branch | Head (short SHA) | Tracked files | What its latest history indicates |
|---|---:|---:|---|
| backup-orphan-apis | 15dccffc | 32 | Astro v4 redesign and retired API experiments; keep as historical evidence only. |
| content/sync-kawi-session-4-2026-12-14 | 4f12ad65 | 29 | Adds Indonesian/English Kawi progress copy and updates the 14 Dec session report. |
| fix/nav-cta-accent-accessibility-2026-12-14 | 668c5817 | 29 | Fixes mobile navigation, CTA behavior and accent contrast/accessibility. |
| main | db8fd837 | 32 | Latest production-line Astro cleanup: “one quiet site on Vercel”; old CNAME removed. |
| maintenance/vercel-single-source | 66eec7fd | 32 | Consolidates design tokens, CI checks and Vercel-only deployment; source of open PR #6. |
| quiet-v10 | 07963319 | 29 | Earlier minimalist Astro v10 design, older palette and reading-column layout. |
| rebuild | 8786c423 | 39 | Current Next.js App Router rebuild; includes facts, design/deploy docs, content modules, case files, SVG diagrams and tests. |
| rebuild-v9 | 8ba43f25 | 29 | Earlier Astro “Dossier Editorial” rebuild with old project/skill copy. |
| redesign/arya-ios-macos-v3 | fa37879c | 32 | iOS/macOS visual redesign; includes a GitHub Pages preview workflow, not suitable as the sole deployment route. |
| redesign/arya-portfolio-clean | 23ff50eb | 30 | Responsive iOS/macOS redesign iteration, based on older Astro site. |
| redesign/portfolio-v2-dec-2026 | 74d8e90e | 29 | Monochrome-red redesign and Dynamic Island experiments. |
| redesign-terminal-v3 | b1582d26 | 33 | Multi-page terminal-noir site with older lab, bot and Kawi content. |
| redesign-v4 | 8ffa8a37 | 31 | One-page bold-type redesign with older activity feed and API-backed content experiments. |
| redesign-v8 | 031684eb | 30 | Deep-navy/azure spec-sheet redesign, older Kawi page and i18n. |

### Repository structure comparison
- The older production and redesign branches are Astro projects: they contain astro.config.mjs, src/pages/index.astro, and src/data/site.ts / src/data/i18n.ts. These include design iterations and historical copy, not the current implementation target.
- The current rebuild branch is Next.js App Router: it contains next.config.ts, src/app/page.tsx, src/app/layout.tsx, typed content modules under src/content, React components, Playwright tests and Vercel configuration.
- The current rebuild tree was recursively inspected. Its selected-work source is src/content/projects.ts; its identity/contact/skills/service source is src/content/site.ts; its i18n base is src/content/i18n.ts.
- The GitHub Pages preview workflow appears in redesign/arya-ios-macos-v3 only. It is not carried into current rebuild. The current rebuild root contains a single CI workflow and vercel.json, with no GitHub Pages or Astro config.
- The rebuild branch head at the time this branch-inventory snapshot was collected was 8786c423dd3d3e23e383cb56e7c8357a853e0211. Subsequent content, accessibility and performance refinements are recorded in the branch commit history. The production main head at that snapshot was db8fd8370fc372710f1e81b95084376f0bd5a77b.

### Additional code-level Kawi evidence
- pyproject.toml declares the Kawi CLI and runtime dependencies: NumPy, PyYAML, safetensors, tokenizers and PyTorch; optional groups include Hugging Face Hub/datasets and development/test/evaluation packages.
- src/kawi/model/config.py documents the Llama-style decoder configuration and validates model dimensions, heads, vocabulary and context length.
- src/kawi/tokenizer.py implements byte-level BPE, fixed special-token IDs, document/chat encoding and decoding.
- src/kawi/data/sources.py defines upstream repositories, source parts, data filters, technical-site allowlists, FIM settings and streaming ingestion.
- docs/architecture.md documents RMSNorm, RoPE, SwiGLU, GQA, tied embeddings, tokenizer format, data mix and the dated 100M training snapshot.
- docs/experiments/f2-ablation.md records rejected experiments and methodology caveats. Do not flatten those experimental results into a claim that every configuration worked.
- Hugging Face dataset card README was read in full; the model card README for kawi-tiny was also read in full. HF metadata and file listing were checked separately.


## Additional Kawi audit: public artifacts, experiments and production route

### Public Hugging Face model artifacts
- Public 20M baseline: https://huggingface.co/KawiLM/kawi-20m-ckpt-a0.
  - Hub metadata checked 15 December 2026: public, Apache-2.0, revision SHA 2c4dd546c7bc148a0939cf63b2a87e7915bf98f2, last modified 8 December 2026.
  - Model card identifies a 21.7M-parameter decoder-only Llama-style model built entirely from scratch: RMSNorm, RoPE, SwiGLU, GQA and tied embeddings.
  - This is the F2 a0 baseline, not the active 100M model and not an Instruct/chat model. The card says it continues text, has weak factual reliability and has no SFT.
  - Reported baseline metrics dated 6 December 2026: validation loss 2.9755, overall bits-per-byte 1.1283, HumanEval/MBPP pass@1 0.0. These are model-card measurements, not current 100M metrics.
  - The model card says the live inference demo uses these exact public 20M weights. Do not describe this checkpoint as the 100M release.
- Public tiny pipeline checkpoint: https://huggingface.co/KawiLM/kawi-tiny.
  - Hub metadata checked 15 December 2026: public, Apache-2.0, revision SHA b6ecfbf1b0477275fb7a46a901b024f99a9d64ac, last modified 8 December 2026.
  - Model card explicitly says it is a 2,146,624-parameter pipeline-validation checkpoint, not a usable language model. It validates corpus → tokenizer → DDP training → evaluation → export.
  - Its 60-step smoke test saw about 720k training tokens; HumanEval/MBPP pass@1 0.0 is expected at that scale.
- The portfolio Kawi case file should link the 20M public baseline first, then kawi-tiny as pipeline evidence, and the corpus dataset. Neither is the active 100M checkpoint.

### Kawi training recipe and experiment evidence
- The current Kawi README, release runbook and PR #17 say the active 100M recipe is locked: a3 data mix (technical data 25%), FIM 0.5, sequence length 1024, no data annealing.
- F2 ablation report: a3 recorded validation loss 2.8965 and overall bpb 1.1043, with improved Indonesian, code, git and technical-source bpb relative to baseline; a2 (Indonesian 25%) and a6 (late English/Python annealing) were rejected. The sequence-2048 experiment a4 was rejected after a CUDA OOM and worse per-source results. Keep these as methodology/decision evidence, not as current 100M results.
- Methodology caveat in docs/experiments/f2-ablation.md: historical aggregate validation-loss comparisons across different data mixes were not apple-to-apple; per-source bpb was used for ablation decisions, and runs had n=1 without repeated seeds. Avoid overstating statistical certainty.
- Latest public docs say SFT converter v3 exists for six sources, but final SFT dataset assembly/preprocessing, fine-tuning and Instruct evaluation are not complete/verified.

### Kawi repository workflow and PR history
- Kawi main head at audit time: 99f3de55e7e9f36eb8fe0f33d4e9e37eab414505, documentation sync for session 4.
- Kawi PR #17, https://github.com/aryasep-a/Kawi/pull/17, “docs: sync Kawi status after pretraining session 4”, was merged 14 December 2026. It changed seven documentation files, added 35 lines and removed 22; it did not change model code, training configuration, checkpoints or run a training job.
- PR #17 is the authoritative update for the 14 December session-4 snapshot: 8,406/10,000 steps (84.06%), approximately 4.41B/5.24B tokens, validation loss 2.3231; session stopped normally at its time budget after weekly Kaggle GPU quota exhaustion, with the next session planned after the 20 December reset.
- Kawi main has CI, CodeQL, prepare-data, pretrain and release GitHub Actions workflows. The release runbook documents checkpoint resume, checkpoint uploads, eval gates and model export. This supports skills in CI automation, training orchestration and model evaluation.
- Kawi source and docs inspected include README.md, CHANGELOG.md, pyproject.toml, docs/architecture.md, docs/release-runbook.md, docs/experiments/f2-ablation.md, src/kawi/model/config.py, src/kawi/tokenizer.py, src/kawi/data/sources.py, src/kawi/train.py, evaluation modules, scripts/export_onnx.py and tests/.

### Additional historical skill timeline from redesign-terminal-v3
This branch contains a more detailed first-person learning timeline. Treat it as historical biography, not a claim that all these products are still maintained:
- 2020: HTML and CSS; simple landing pages.
- 2021: JavaScript practice and rebuilding websites by understanding existing code.
- 2022–2023: Python and Telegram bot development using Pyrogram and Telethon.
- 2023 onward: Go and bot automation across messaging platforms.
- 2024–2025: PostgreSQL, MongoDB, VPS/hosting, Godot and Lua/Luau scripting for Roblox tools/UI.
- 2025: study of AI/model-training concepts before beginning hands-on model work.
- 2026 onward: Kawi model, tokenizer, corpus and training pipeline.
- These details support historical capabilities in Go, Python automation, Pyrogram/Telethon, PostgreSQL, MongoDB, VPS operations, Godot and Lua/Luau. Do not turn the old bot or Roblox tools into active project cards.

### Production route migration warning
- The current production deployment on main is still the Astro site. Both https://aryaseptian.my.id/ and https://aryaseptian.my.id/kawi returned HTTP 200 at audit time.
- The production /kawi route is a separate Kawi dossier page with the dated session-4 progress snapshot and links to GitHub/Hugging Face artifacts.
- The Kawi README describes a live demo at the portfolio domain using the public Kawi-20M baseline weights and a site learning endpoint. The static page HTML confirms the /kawi dossier route, but does not expose enough information to independently verify the interactive inference endpoint's exact path.
- The Next.js rebuild branch currently has no /kawi route. A production cutover would therefore replace the existing /kawi route unless it is deliberately migrated or retired. Do not silently claim it has been preserved. This is a release decision/TODO for the owner before promoting rebuild to production.


## Portfolio refresh — 16 December 2026
- The Next.js rebuild now uses a concise home page and static project detail routes: /work/kawi, /work/kawi-corpus, /work/portfolio, plus English counterparts under /en/work/.
- The legacy /kawi path redirects permanently to /work/kawi.
- The visual system is an original macOS/iOS-inspired layout: translucent desktop navigation, compact mobile dock, neutral adaptive light/dark colors, restrained slate accent, and a CSS 3D Kawi illustration.
- Motion is limited to client-side reveal/orbit effects and respects reduced-motion preferences. The site uses Next.js App Router static generation and server-rendered project content.
- Email is copied on demand; no mailto link, plain visible email text, or JSON-LD email field is emitted. X is labelled X/Twitter.
- Home content contains only identity, dated Kawi metrics, three selected projects, concise evidence-backed capabilities, and contact paths. Project explanations live on separate routes.
- Latest Kawi project card labels progress as a dated snapshot (14 Dec 2026), not a live training state.

- Performance refinement: the hero 3D object and scroll reveals are CSS-driven; only clipboard copy uses client JavaScript. System font stacks replace remote font downloads to reduce initial render delay.

- Tailwind's unused utility framework and PostCSS plugin were removed; the portfolio uses its small custom CSS design system directly to reduce render-blocking styles and first paint time.

## Current portfolio content ownership (16 December 2026)
The current Next.js site separates biography from technical case-study documentation:
- Home (/, /en): identity, concise profile preview, selected work, contact and a short dated Kawi status snapshot. It does not host the corpus documentation.
- Profile (/profile, /en/profile): personal background, learning timeline, historical work and a brief current-focus link to Kawi. It must not contain corpus statistics, tokenizer specifications, training metrics, model checkpoint documentation or the Kawi technical tutorial.
- Kawi (/work/kawi, /en/work/kawi): model purpose, from-scratch implementation, decoder-only architecture, tokenizer, data/training pipeline, dated training snapshot, checkpoint distinctions, evaluation caveats and unfinished work.
- kawi-corpus (/work/kawi-corpus, /en/work/kawi-corpus): dataset scope, exact train+validation totals, 12 primary parts, separate FIM-0 control parts, upstream source families, processing pipeline, uint16/BOS/EOS format, provenance and licensing caveats.
- Arya Portfolio (/work/portfolio, /en/work/portfolio): website stack, page architecture, UX/accessibility, QA and Vercel deployment workflow.
- The public corpus numbers are dataset-level statistics, not tokens already consumed by Kawi's 100M training run. The 14 Dec 2026 Kawi training values are a dated report, not live telemetry.
