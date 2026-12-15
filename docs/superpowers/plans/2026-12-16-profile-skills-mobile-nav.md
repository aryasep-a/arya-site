# Profile & Navigation Implementation Plan

**Goal:** Add an informative Profile section before Projects, a continuous skills marquee, and a more tactile mobile navigation dock.

**Architecture:** Preserve Next.js App Router and server-rendered portfolio content. Add a small client component for scroll-aware mobile navigation using IntersectionObserver. Use CSS keyframes for the marquee. No new dependencies.

**Design:** docs/superpowers/specs/2026-12-16-profile-skills-mobile-nav-design.md

## Task 1: Regression tests first
- [ ] Extend Playwright tests to assert Profile appears between Hero and Projects.
- [ ] Assert ID and EN profile copy and marquee content.
- [ ] Assert mobile dock has Home, Work, Profile, Contact, accessible names and valid hrefs.
- [ ] Assert active navigation changes as Profile/Work sections enter view.
- [ ] Assert marquee honors reduced-motion and does not cause horizontal overflow.

## Task 2: Profile and skill marquee
- [ ] Add bilingual Profile section immediately after hero.
- [ ] Move relevant verified capabilities into the marquee and remove the old standalone capabilities block.
- [ ] Add seamless CSS marquee, pause behavior and reduced-motion fallback.

## Task 3: Navigation
- [ ] Add Profile to desktop navigation.
- [ ] Build accessible mobile dock with inline SVG icons, dividers, active/pressed states and safe-area spacing.
- [ ] Add IntersectionObserver active-section tracking; avoid scroll event polling.

## Task 4: Verify
- [ ] Run lint and typecheck.
- [ ] Run Playwright, including mobile viewport and reduced-motion checks.
- [ ] Run production build.
- [ ] Inspect diff for bilingual completeness and unchanged project data.
- [ ] Open PR and inspect Vercel preview; do not merge or deploy production without explicit authorization.