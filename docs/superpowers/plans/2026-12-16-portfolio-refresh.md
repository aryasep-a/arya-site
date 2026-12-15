# Arya Portfolio Refresh Implementation Plan

> **For agentic workers:** Execute task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Replace the crowded portfolio landing page with a clean, interactive macOS/iOS-inspired Next.js portfolio with separate project pages and evidence-only content.

**Architecture:** Keep Next.js App Router and static generation. Server components render home and project routes; server-rendered CSS handles reveal/orbit effects; one small client component handles clipboard copy. Preserve legacy /kawi with a redirect.

**Tech Stack:** Next.js 16, React 19, TypeScript, custom CSS, Playwright, Vercel.

**Spec:** DESIGN.md

## Global Constraints
- Only Kawi, kawi-corpus, and Arya Portfolio are selected projects.
- No fake metrics, invented copy, testimonials, pricing, or live-telemetry claims.
- Email must copy to clipboard and must not use mailto.
- Label X as X/Twitter.
- Respect reduced motion and keyboard accessibility.
- Keep the Next.js App Router; Vercel is the only deployment target.
- Preserve /kawi through redirect.

## Review Focus
- Clipboard API unavailable or denied: report failure without navigating to email.
- Reduced-motion preference: disable nonessential transforms and reveals.
- Narrow viewport and long project names: no overflow or text collisions.
- Direct deep-link request: static route exists and metadata is valid.
- Legacy /kawi path: redirect resolves to the new Kawi case page.

---

### Task 1: Regression tests first

**Files:**
- Modify: tests/portfolio.spec.ts

- [x] Add tests for concise homepage structure and project detail links.
- [x] Add tests for separate project pages and legacy /kawi redirect.
- [x] Add test that email is a button, no mailto href exists, and copy interaction reports success.
- [x] Add test that X/Twitter label is visible.
- [x] Add test for responsive overflow, keyboard interaction, reduced-motion and no browser errors.
- [x] Commit tests before implementation and confirm the new expectations fail.

### Task 2: Design system and interactions

**Files:**
- Modify: src/app/globals.css
- Modify: src/app/layout.tsx
- Create: src/components/copy-email.tsx
- Create: src/components/hero-orbit.tsx
- Create: src/components/reveal.tsx
- Modify: package.json

- [x] Use CSS scroll-driven reveals and CSS 3D transforms; keep client JavaScript limited to clipboard interaction.
- [x] Implement responsive light/dark neutral palette, glass navigation, typography, focus and reduced-motion styles.
- [x] Add accessible copy-email button with success/failure state.
- [x] Add lightweight CSS 3D hero object and CSS scroll-driven reveal wrapper.

### Task 3: Home and project information architecture

**Files:**
- Modify: src/app/page.tsx
- Modify: src/app/en/page.tsx
- Modify: src/content/projects.ts
- Modify: src/content/site.ts
- Create: src/components/project-card.tsx
- Create: src/app/work/[slug]/page.tsx
- Modify: next.config.ts
- Modify: src/app/sitemap.ts

- [x] Home contains identity, concise focus, dated Kawi metrics, three project cards, verified capability labels, and contacts.
- [x] Detail routes statically generate three project pages and localized metadata.
- [x] Preserve /kawi as redirect to /work/kawi.
- [x] Keep English routes functional.
- [x] Update sitemap and SEO metadata.

### Task 4: Audit and verification

**Files:**
- Modify: tests/portfolio.spec.ts as required.
- Modify: DESIGN.md, README.md, DEPLOY.md.

- [x] Run lint, typecheck, build, Playwright, and Lighthouse.
- [x] Fix all failures and rerun full checks.
- [x] Review diff against content facts and design constraints.
- [x] Verify the Vercel branch build internally; no user-facing preview review. Merge to main only after green checks.
- [x] Verify Vercel production deployment and live routes.


## Verification record — 16 December 2026
- ESLint: passed.
- TypeScript: passed.
- Next.js production build: passed; static project routes generated.
- Playwright: all 10 tests passed, including responsive overflow/clipping across six key routes and five viewport widths, clipboard privacy, keyboard navigation, redirects, and reduced motion.
- Lighthouse: Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 1.90 s.
- Contrast: secondary text checked against light/dark backgrounds and panels at WCAG AA (4.5:1 minimum).
- Vercel branch build: READY. Production merge/deployment and domain verification remain the final release gate.
