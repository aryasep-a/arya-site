# Full Profile & Kawi Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Add a dedicated bilingual Profile page that tells Arya's journey and explains Kawi in plain language while keeping Home concise.

**Architecture:** Store the profile narrative as typed bilingual content, render it through one shared server component for /profile and /en/profile, and link the existing Home Profile preview to it. Reuse existing Next.js routes, design tokens and CSS; add no dependencies.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS, Playwright.

**Spec:** docs/superpowers/specs/2026-12-16-full-profile-kawi-story-design.md

## Global Constraints
- Complete ID and EN routes.
- Kawi metrics are dated 14 Dec 2026, not live telemetry.
- Public Kawi-20M baseline and kawi-tiny validation checkpoint are not the active 100M checkpoint.
- No claim of completed pretraining, SFT, or public 100M release.
- No new dependencies; preserve project detail URLs and keep Home concise.

## Review Focus
- Locale switch and links must remain inside the matching language route.
- Timeline dates describe learning history, not professional tenure.
- Dataset token count must not be confused with tokens already processed by the model.
- Public baseline and tiny checkpoint must not be presented as the 100M model.
- Mobile story sections must remain readable without overflow or overly dense paragraphs.

---

### Task 1: Profile route tests (RED)
**Files:**
- Modify: tests/portfolio.spec.ts
- Create: src/app/profile/page.tsx
- Create: src/app/en/profile/page.tsx
- Create: src/components/profile-page.tsx
- Create: src/content/profile.ts

**Interfaces:**
- ProfilePage component accepts `locale: "id" | "en"`.
- Profile content exports bilingual narrative, timeline, build areas, Kawi explainer and source URLs.

- [ ] Add Playwright tests asserting /profile and /en/profile return 200, localized H1/TL;DR, journey and Kawi explainer sections.
- [ ] Assert Home Profile CTA points to /profile and /en/profile respectively.
- [ ] Assert page includes dated snapshot qualification, current limitations and links to Kawi and corpus.
- [ ] Run targeted test and confirm expected failure before implementation.

### Task 2: Structured bilingual narrative
- [ ] Create typed content with concise first-person copy grounded in historical branches and content/facts.md.
- [ ] Keep historical work labeled as historical; distinguish it from active selected projects.
- [ ] Add the Kawi plain-language analogy, five-step workflow, progress, caveats, next milestones and evidence links.

### Task 3: Render dedicated pages
- [ ] Create shared server-rendered ProfilePage component with locale-specific labels and copy.
- [ ] Add /profile and /en/profile route metadata and canonical URLs.
- [ ] Add Home Profile CTA in both locales without expanding the Home content.

### Task 4: Design and accessibility
- [ ] Add responsive editorial timeline, build-area cards, Kawi process steps and progress snapshot styles.
- [ ] Use semantic headings, ordered lists, accessible progress text and visible historical labels.
- [ ] Respect reduced-motion preferences and ensure no horizontal overflow at 360px/390px.

### Task 5: Verification and release
- [ ] Run lint, typecheck, Playwright and production build.
- [ ] Inspect ID/EN content, SEO metadata, internal links and diff.
- [ ] Update PR #10, wait for required GitHub checks, merge only after green checks.
- [ ] Deploy the merged main commit to Vercel Production as explicitly authorized; inspect deployment status and production URLs.
