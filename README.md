# Arya Septian Anggara — Portfolio

Personal developer portfolio focused on verified work: Kawi, kawi-corpus, and selected web engineering.

## Stack
- Next.js App Router (static generation) + TypeScript
- Hand-rolled CSS design system in `src/app/globals.css` (no UI framework): type-first hierarchy, near-black dark mode, hairline borders, one indigo accent, mono metadata labels
- Automatic light/dark theming via `prefers-color-scheme`; entrance motion and hover microstates with full `prefers-reduced-motion` support
- Mobile-first layout: sticky top bar on desktop, floating dock nav on mobile
- Playwright end-to-end tests (`tests/portfolio.spec.ts`)

## Routes
- `/` — Indonesian home (hero, Kawi release snapshot, 3 project cards, capabilities, contact)
- `/en` — English home
- `/work/kawi`, `/work/kawi-corpus`, `/work/portfolio` — project details
- `/en/work/*` — English project details
- `/kawi` — permanent redirect to `/work/kawi` for old links
- `/kawi-demo` — Kawi demo (server API with in-browser fallback; self-contained route; do not edit — see below)

## Structure
```
src/
  app/
    (id)/…            # Indonesian routes (root)
    (en)/en/…         # English routes
    globals.css       # design system (tokens, components, motion, reduced-motion)
    kawi-demo/        # DO NOT EDIT: verified AI demo (route.ts, csp.ts, demo_html.ts)
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  components/         # site-header, portfolio-home, project-card, project-detail, hero-orbit, copy-email, reveal
  content/
    site.ts           # identity + verified contact links
    projects.ts       # evidence-backed project facts & detail copy (ID + EN)
content/facts.md      # audited factual inventory and provenance
DESIGN.md             # design principles, references, content rules
DEPLOY.md
```

## Content rules
- All Kawi figures are dated snapshots from public releases (Base v0.5.0: 10,000 steps / 5.24B tokens, val 2.3052, bpb 0.8909; Instruct v1.0.0 experimental: SFT 28,598 pairs, 4 iterations, bpb 0.8564, indonesian_rate 0.3333 (eval.json v1.0.0), 100M capacity limit documented on the model card). Never present them as live telemetry; never invent numbers.
- Email is a copy-to-clipboard action only — never a mailto link or visible page text.
- `src/app/kawi-demo/` and `vercel.json` must not be modified (demo is verified working; site CSP depends on vercel.json).

## Checks
```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Deploy is automatic via Vercel on push to `main`. See [DESIGN.md](./DESIGN.md) and [DEPLOY.md](./DEPLOY.md).
