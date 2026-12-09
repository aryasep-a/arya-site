# Portfolio v3 — Design Doc

Date: 2026-12-09
Owner: arya (aryasep-a) — solo developer
Status: draft, pending builder check

## Intent & why

Remake aryaseptian.my.id from a measured-engineer portfolio into a **layered personal portfolio** whose first impression depends on who is looking:

- **Layer 1 — surface (hiring people):** clean, professional, *mysterious* — a hook that makes people want to explore, not a résumé dump. Lowest effort priority; it is the cover, not the content.
- **Layer 2 — depth (fellow engineers):** raw experiment logs, decisions with the numbers that killed hypotheses (a2 regression, a4 OOM, a6 rejection). Promoted from footnote to a first-class page (`/lab/`).
- **Layer 3 — the site itself (frontend devs / UI-UX designers):** the design must read as a crafted artifact — custom grid, purposeful micro-interactions, authored rhythm. Highest effort priority.

Secondary goals: everything (text, colors, fonts, animation timing, experience, skills, projects, contact links) editable from a Discord bot; site status viewable from Discord. Kawi 20M demo and AI chat are **removed**. Slogan and identity stay ("Independent Engineer", honest-measured ethos).

## Goals

- Multi-page site (routes, not one-page scroll): `/` (layer-1 hook), `/work/` (projects), `/lab/` (raw experiments — layer 2), `/about/` (story + failures kept), `/contact/` (short).
- All page-to-page transitions are animated and **themed by the destination layer** (work = precision, lab = experiment, about = narrative).
- Content managed live from Discord via the existing TemplateStore bot (Discord app 1579760826821116048) — a new `/site` command, same select-menu → modal → preview → commit UX as `/template`.
- Content lives in Cloudflare D1; theme config (colors, font choice, animation timing tokens) lives in Cloudflare KV and is read client-side, so look changes need **no rebuild**.
- Any content change triggers a Vercel rebuild via Deploy Hook so static pages stay fresh and SEO-safe.
- English for all main copy, plus a distinct Indonesian personal element (e.g. a small "catatan pribadi" block / footer whisper in Indonesian) as a personal signature.
- Zero overflow on mobile 390 and desktop 1440; `prefers-reduced-motion` respected (these are carried-over hard rules). **No-JS is relaxed by owner decision**: JS is allowed wherever it serves the theme/layer character, with a soft budget (~100 KB across the site) — content should still render sensibly without JS where it costs nothing, but JS-first behavior is fine when it strengthens the design.

## Non-goals

- No per-visitor audience detection (no fake personalization).
- No new bot application — reuse the TemplateStore bot.
- No user accounts, no public CMS.
- Keep Astro. No Next.js/React migration.

## Anti-goals (failure states)

- Site reads as a generic AI-generated template (the #1 thing this redesign must avoid).
- The Discord CMS makes the site feel like it's being edited live/mid-visitor (half-finished copy visible).
- Removing the demo/chat breaks pages or leaves orphaned config silently.

## Constraints

- Free-tier services only (Cloudflare D1/KV free tier, Vercel free tier).
- Node >= 22.23.4 build gate; existing QA pipeline (astro check → build → preview deploy → overflow test at 1440/390) stays mandatory.
- Identity tokens that must survive the redesign: the honest-measured voice, "Independent Engineer" positioning, Kawi as current focus. The visual token system (colors/radius) is explicitly **replaceable** this time — the user chose full remake — but must remain token-driven (no hardcoded colors).
- Only the user can authorize production deploys (push to main = user gate, as before).

## Approaches considered

1. **Next.js + React migration with server-rendered content** — rejected: adds runtime complexity and no benefit for a mostly-static portfolio; Astro static output + islands already covers the interaction needs.
2. **Fully live-rendered site (no rebuild, D1 read per request via SSR)** — rejected: hurts SEO guarantee, slower TTFB, more runtime cost on free tier; hybrid keeps pages static.
3. **Hybrid (chosen): content in D1 + theme in KV + auto-rebuild on content change + client-side theme config.** Content changes rebuild (~30–60 s, acceptable), theme changes are instant client-side, SEO always safe.

## Content architecture (chosen)

- **D1 tables** (Cloudflare account 8cc3f483e88f579a48de0224f7e3417e): `pages_copy` (keyed per page/section/slot), `projects`, `experiments` (lab entries: name, hypothesis, result numbers, verdict), `experience`, `skills`, `contact_links`. Every row: `updated_at`.
- **KV `site-theme`**: JSON of the theme config — accent/base colors, chosen font, motion duration/easing scale, ticker/transition character flags.
- **Build-time**: Astro pages fetch D1/KV at build (via a small fetch script with CF API token from `~/.config/cf_token`) and bake into static HTML; a `theme.js` snippet also fetches KV client-side at load for instant theme application (build-time values are the fallback).
- **Rebuild trigger**: bot calls the Vercel Deploy Hook after a content commit.
- **Vercel Deploy Hook URL + CF API token** stored server-side as bot env secrets, never in repo. Vercel build env gets `CF_API_TOKEN`/`CF_ACCOUNT_ID`/`CF_D1_DB_ID` (the local `~/.config/cf_token` is only for local builds); the bot keeps its own copies.
- **Theme serving (decided)**: a small read-only Cloudflare Worker exposes `GET /theme` (reads KV, CORS-locked to aryaseptian.my.id, no cache or short cache). The page ships build-time theme values as inline defaults (no FOUC, works with JS off), and `theme.js` swaps in live values on fetch. Theme changes are therefore instant, no rebuild.
- **Release gate (decided)**: bot writes to production content are the user's release gate — the old "manual approve before push to main" rule is superseded for content (only the owner's Discord ID can trigger it). Framework/config changes to the repo still follow the old manual-gate rule.
- **Draft staging (decided)**: none — preview-before-commit in Discord is sufficient for a single user; no `published` flag. The bot polls the Vercel deploy after the hook call and reports build failure explicitly, so a failed rebuild never looks like a success.
- **Modal limit**: Discord modals cap at 5 fields — long records (experiments) are edited per-field or in two steps, mirroring the `/template` pattern.

## Discord bot (chosen UX, mirrors TemplateStore)

- `/site` on the TemplateStore bot → main select menu: `hero` / `projects` / `lab` / `experience` / `skills` / `contact` / `theme` / `site status`.
- Target → action select (add / edit / delete) → modal form with current values prefilled → preview embed with confirm/deny buttons → on confirm: write to D1/KV, call Deploy Hook, reply with build status link.
- `/site status`: embed showing last deploy (from Vercel API), current theme config, content row counts, build freshness — the "kondisi website" view.
- Auth: bot command restricted to the user's Discord ID (+ friend's ID, same as store).

## Page transition & motion design (direction)

- Route changes use the View Transitions API (Astro native support) with a per-destination character: work = clean wipe/measured step; lab = glitch/scatter; about = slower narrative dissolve. All gated behind `prefers-reduced-motion` (instant swap).
- Layer-1 page keeps: mono micro-labels, one bold claim, minimal visible data (mystery), one obvious "go deeper" path.
- Layer-2 (`/lab/`): tables of raw numbers, experiment verdicts, failure entries presented as first-class records; Indonesian personal asides live here and in the footer whisper.
- Layer-3 craft: bespoke type scale, non-generic section rhythm, purposeful hover/motion details — the execution quality bar is the highest of the three layers.

## Removals (two-sided rule)

Remove UI **and** wiring; report orphans before permanent deletion:
- `api/chat.js` → orphan: GROQ/GEMINI/PLUGSKY/OPENROUTER keys + models in Vercel env.
- `api/demo.py` + `api/requirements.txt` → orphan: HF_TOKEN (demo read), numpy/tokenizers deps.
- `api/learn.js` → orphan: GH_LEARN_TOKEN; also the Kawi-learn correction intake disappears from the site (Kawi project itself unaffected).
- `src/scripts/console.ts`, `src/scripts/demo.ts` and their homepage sections.
- CSP/headers in `vercel.json` stay as-is (connect-src can stay `'self'`; no third-party calls remain).

## What's left to the builder

- Exact D1 schema columns and bot command wiring details.
- Concrete visual design (mockups for layer-1 identity; user reviews before build per the ui-design-mockups flow).
- Copy for all new content (EN + Indonesian asides) — sourced from the user's real story; no invented facts.
- Migration: current hardcoded content → seed script into D1.
