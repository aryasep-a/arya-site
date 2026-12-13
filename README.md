# arya-site

Portfolio pribadi Arya Septian Anggara, dibangun dengan Astro dan TypeScript.

- Production: https://aryaseptian.my.id
- Repository: https://github.com/aryasep-a/arya-site
- Redesign branch: `redesign/arya-ios-macos-v3`

## Design direction

- Desktop: inline navigation dengan komposisi editorial terinspirasi macOS.
- Mobile: toolbar bergaya iOS, language switch, Dynamic Island, dan navigation sheet.
- Visual: monochrome, latar terang bertekstur/ambient, aksen merah.
- Dynamic Island: section aktif saat diam, persentase scroll saat bergerak.
- Bahasa: Indonesia dan English.

## Stack and structure

- Astro static output, TypeScript browser interactions, custom CSS.
- Local fonts: Space Grotesk and JetBrains Mono.
- `src/pages/index.astro`: homepage.
- `src/pages/kawi.astro`: Kawi project dossier.
- `src/pages/404.astro`: not-found page.
- `src/components/SiteHeader.astro`: brand, language switch, Dynamic Island, navigation.
- `src/layouts/Layout.astro`: SEO metadata, JSON-LD, shared document shell.
- `src/scripts/main.ts`: navigation, Dynamic Island, reveal, email copy.
- `src/data/i18n.ts`: Indonesian/English dictionary.
- `src/data/site.ts`: project, skills, timeline, contact data.
- `src/styles/global.css`: design tokens, responsive layout, motion, focus, contrast.
- `api/contrib.js`: optional GitHub contribution endpoint; token comes from environment.
- `vercel.json`: redirects and security headers.
- `scripts/qa.mjs`: regression checks.

## Development and validation

Use the Node version in `.nvmrc`.

```bash
npm ci
npm run dev
npm run check
npm run qa
npm run build
```

The build command runs Astro check, regression QA, then writes static output to `dist/`.

## Preview and production

- Pull requests and pushes to `main` run CI.
- Pushes to `redesign/arya-ios-macos-v3` build a GitHub Pages preview with `/arya-site/` base path and noindex metadata.
- Production uses Vercel with root base path `/`.
- Audit work does not deploy or modify production. Production changes require explicit owner approval.

## Environment

`GH_TOKEN` is required only if `api/contrib.js` is used. Use the minimum required read permissions. Never commit secrets or `.env` files.
