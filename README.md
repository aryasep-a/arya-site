# Arya Portfolio v2

Greenfield rebuild for **aryaseptian.my.id** using Astro 5, React 19 Islands, Tailwind CSS v4, Motion v12, and the Vercel adapter.

## Development

- Node.js 22
- `npm install`
- `npm run dev`

## Quality checks

- `npm run format`
- `npm run check` (executes `biome check .`)
- `npm run build`
- `npx playwright install chromium`
- `npx playwright test`

Playwright uses the production preview server on port 4321.

## Retained Kawi routes

- `/kawi-demo` serves the existing standalone Kawi browser demo.
- `POST /api/kawi` keeps the server-side API proxy. Configure `KAWI_API_KEY` as a Vercel server environment variable. The secret is not sent to the browser.

## Evidence boundary

Project content is scoped to `INVENTORY_EVIDENCE_VERIFIED.md`. Research items remain labelled ACTIVE WIP or PLANNING; targets are not described as completed outcomes.
