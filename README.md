# Arya Septian Anggara — Portfolio

A personal developer portfolio focused on verified work: Kawi, kawi-corpus, and selected web engineering.

## Run locally
```bash
npm install
npm run dev
```

## Stack
- Next.js App Router and TypeScript
- React and a lightweight custom CSS design system
- CSS scroll-driven reveals and lightweight transforms
- Animated anime-inspired CSS hero mascot (no WebGL runtime)
- Static project routes and server-rendered content
- Playwright end-to-end tests

## Routes
- `/` — Indonesian home
- `/en` — English home
- `/work/kawi`, `/work/kawi-corpus`, `/work/portfolio` — project details
- `/en/work/*` — English project details
- `/kawi` — permanent redirect to `/work/kawi` for old links

## Content source
- `content/facts.md` — audited factual inventory and source provenance
- `src/content/site.ts` — identity and verified contact links
- `src/content/projects.ts` — evidence-backed project facts and structured, localized case-study sections

Keep training metrics dated and explicitly label them as snapshots, never live telemetry. Email is copied to clipboard; do not change it to a mailto link.

## Checks
```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

See [DESIGN.md](./DESIGN.md) and [DEPLOY.md](./DEPLOY.md).
