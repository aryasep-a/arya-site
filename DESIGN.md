# Design direction — Arya portfolio (2026 refresh)

## References studied
- **Linear** (linear.com / Linear Method): near-monochrome palette + one deliberate accent, typography as the brand anchor, interaction-dense but visually sparse surfaces.
- **Vercel** (vercel.com, Geist design system): near-true-black dark theme, hairline borders instead of shadows, flat surfaces, tight radius, restrained color used only for meaning.
- **Rauno Freiberg** (rauno.me / "Invisible Details of Interaction Design", Devouring Details): motion with intent (200–500 ms, ease-out entrances, staggered follow-through), crafted microstates (hover/focus/active), robustness over decoration.
- **paco.me / karanpratapsingh portfolio** (community references): mono metadata labels, hairline-divided lists instead of card overload, mobile-first restraint.

## Principles adopted
1. **Typography first.** One sans family (system stack, tight tracking on display sizes) + one mono family for metadata. Hierarchy from scale/weight/color only — no decorative fonts.
2. **Near-true-black dark mode, crisp light mode.** Dark background `#0a0a0a`, ink `#ededed`; light `#fafafa` on `#0a0a0a`-ink. Background "disappears"; content carries the page.
3. **Hairlines over shadows.** Sections, cards and rows are separated by 1px borders at ~8–15% opacity. No glow shadows, no backdrop-blur depth illusions.
4. **One accent, rationed.** A single indigo accent (`#6e79d6` dark / `#4f5ac2` light) used only for primary actions, live indicators, focus ring and links. If the accent appears elsewhere, it is a mistake.
5. **Mono is for scanning, sans is for reading.** Eyebrows, status labels, section numbers and figures are uppercase mono at 11–12px with tracking; body and headings are sans.
6. **Motion with intent.** Entrance reveals are 400–600 ms ease-out with small staggers; hover states translate/lift 2px. Everything respects `prefers-reduced-motion` (animations collapse to 0.01 ms).
7. **Mobile-first layout.** Base styles target ~360px; grid and type scale expand at 640/900/1200px. Fixed bottom dock on mobile, top bar on desktop.
8. **Crafted microstates.** Every interactive element has hover, focus-visible and active states; focus ring uses the accent with offset.

## Information architecture (unchanged)
- `/` ID home, `/en` EN home; `/work/[slug]` and `/en/work/[slug]` detail pages; `/kawi` redirect; `/kawi-demo` untouched.
- Home = hero → Kawi release snapshot → 3 selected projects → capabilities → contact → footer.

## Content rules (honest numbers, unchanged)
- Kawi Base v0.5.0: 10,000 steps / 5.24B tokens, val loss 2.3052, bpb 0.8909, HumanEval 0.0, MBPP 0.39%, MMLU-eng 26.2%.
- Kawi Instruct v1.0.0 (released 20 Dec 2026, experimental): SFT 28,598 pairs, 4 iterations, bpb 0.8564, indonesian_rate 0.36, 100M capacity limit documented on the model card.
- kawi-corpus: 11,729,405,914 tokens / 12,090,720 docs / 44.45 GB (dataset card, checked 15 Dec 2026).
- kawi-tiny (2.1M params) is a pipeline-validation checkpoint; kawi-20m is a baseline. No hype copy, no invented metrics, no fake telemetry.
- Email stays copy-to-clipboard only (never a mailto link, never visible page text, kept out of JSON-LD).

## Do not touch
- `src/app/kawi-demo/` (route.ts, csp.ts, demo_html.ts) — verified working AI demo.
- `vercel.json` — CSP depends on it.
