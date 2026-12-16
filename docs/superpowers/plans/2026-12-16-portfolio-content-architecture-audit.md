# Portfolio Content Architecture Audit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore clear content ownership so Profile tells Arya's story while Kawi and kawi-corpus case studies carry their own technical depth.

**Architecture:** Keep the existing Next.js App Router and typed content modules. Replace the Profile page's Kawi dossier with a concise current-focus link, extend localized project content with structured sections, and enforce page boundaries with Playwright.

**Tech Stack:** Next.js 16, React 19, TypeScript, custom CSS, Playwright.

**Spec:** docs/superpowers/specs/2026-12-16-portfolio-content-architecture-design.md

## Global Constraints
- Preserve Indonesian and English routes.
- Preserve the three selected projects and existing public links.
- Keep Kawi training values explicitly dated 14 Dec 2026 and never present them as live.
- Do not claim the 100M experiment is complete or publicly released.
- Do not confuse Kawi-20M or kawi-tiny with the 100M model.
- Keep historical bot and Roblox experience out of active project cards.
- Do not deploy as part of this change.

## Review Focus
- Profile route must not expose corpus figures, tokenizer specifications or training metrics.
- Kawi route must distinguish current 100M experiment from public baseline and pipeline-validation artifacts.
- Corpus route must distinguish 12 primary parts from the two FIM-0 ablation-control parts.
- Indonesian and English case-study sections must have equivalent factual scope.
- Existing links, canonical routes and mobile navigation must remain intact.

---

### Task 1: Enforce page-content boundaries with regression tests

**Files:**
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- Tests assert visible content by route; no new production API.

- [ ] Add assertions that Profile includes a concise Kawi current-focus mention and a link to `/work/kawi`, but excludes detailed model and dataset content (for example `11,729,405,914`, `44.45 GB`, `Validation loss`, `Byte-level BPE`, and `8,406 / 10,000`).
- [ ] Add assertions that `/work/kawi` contains architecture, tokenizer, dated training snapshot, checkpoint distinctions and limitations.
- [ ] Add assertions that `/work/kawi-corpus` contains corpus totals, primary-part count, source/processing details, format and license caveats.
- [ ] Run the relevant Playwright test and verify it fails against the current content for the expected misplaced/missing content.

### Task 2: Refocus Profile content and page

**Files:**
- Modify: `src/content/profile.ts`
- Modify: `src/components/profile-page.tsx`

**Interfaces:**
- Replace `profileStory.kawi` and `profileStory.sources` with a concise `profileStory.currentFocus` localized object.
- Keep existing journey and work-area content.

- [ ] Make the 2026 timeline entry biographical and concise; keep the project name but remove implementation inventory.
- [ ] Add a short current-focus section with a plain-language sentence and one link to `/work/kawi`.
- [ ] Remove profile-only corpus numbers, tokenizer facts, progress panel, model limitations and technical source list.
- [ ] Keep the page fully localized and readable on mobile.

### Task 3: Expand Kawi and corpus case studies

**Files:**
- Modify: `src/content/projects.ts`
- Modify: `src/components/project-detail.tsx`

**Interfaces:**
- Add `ProjectSection` with localized title, body paragraphs and optional bullet list.
- Add `sections` to both default and English project content.
- Render sections as distinct, readable detail sections.

- [ ] Add Kawi sections for project purpose, from-scratch model/architecture, tokenizer, training pipeline, dated progress/checkpoint status, evaluation caveats and limitations.
- [ ] Add kawi-corpus sections for purpose/scope, statistics and source families, cleaning/deduplication/decontamination/FIM pipeline, token shard format/provenance and licensing.
- [ ] Keep current project facts and links, correcting labels where they are misleading.
- [ ] Ensure English content carries the same evidence and caveats as Indonesian content.

### Task 4: Audit home, design docs and route tests

**Files:**
- Modify: `src/components/portfolio-home.tsx`
- Modify: `tests/portfolio.spec.ts`
- Modify: `DESIGN.md`
- Modify: `README.md`
- Modify: `content/facts.md` only where the current content-ownership notes are stale or contradictory.

- [ ] Change the home project count label from "active projects" to "selected projects" because a public dataset is not an active software service.
- [ ] Keep the Home Kawi snapshot concise and dated; do not repeat corpus documentation there.
- [ ] Update design/content documentation to reflect the new page ownership.
- [ ] Run lint, typecheck, build and the full Playwright suite.
- [ ] Review all Indonesian/English routes and internal links before opening a PR.

## Completion checks
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:e2e`

Expected: all commands exit 0; profile boundary tests and project case-study tests pass in both locales.
