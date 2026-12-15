# Arya Septian Anggara — Portfolio

A static-first personal portfolio focused on real work, especially the Kawi language-model project and its training progress.

## Run locally
```bash
npm install
npm run dev
```

## Stack
- Next.js App Router and TypeScript
- Tailwind CSS
- Static-first server-rendered pages
- Native HTML disclosures for technical details

## Content
- `src/content/site.ts`: identity and verified contact links
- `src/content/projects.ts`: project summaries, technical details and evidence
- `content/facts.md`: audited source-of-truth facts

## Editing
Update project summaries and details in `src/content/projects.ts`. Keep progress figures dated and explicitly label them as snapshots, never live telemetry. Contact links live in `src/content/site.ts`.

## Languages
Indonesian is the default. English is served at `/en`. Keep locale-specific copy in the route and add localized metadata when expanding languages.

## Checks
```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

See [DESIGN.md](./DESIGN.md) and [DEPLOY.md](./DEPLOY.md).
