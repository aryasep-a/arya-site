# Deployment — Vercel only

## Current setup
- Repository: aryasep-a/arya-site.
- Vercel project: arya-site.
- Production domain: aryaseptian.my.id.
- Framework: Next.js App Router. Node.js 22.x. Build command: npm run build.
- Vercel is the only hosting target. Do not deploy to GitHub Pages, Netlify, Cloudflare Pages, or a VPS.

## Release checks
- [ ] GitHub Actions passes lint, typecheck, production build and Playwright.
- [ ] Lighthouse performance, accessibility, best practices and SEO each score at least 95.
- [ ] Check 360, 390, 768, 1280 and 1440 px viewports for overflow and text collisions.
- [ ] Verify light and dark color schemes and keyboard focus.
- [ ] Verify reduced-motion behavior and clipboard interaction.
- [ ] Verify /, /en, all three /work/* pages, all three /en/work/* pages, and the /kawi redirect.
- [ ] Verify metadata, Open Graph, sitemap, robots, and Person JSON-LD.
- [ ] Confirm all project and contact links against content/facts.md.
- [ ] Confirm Vercel production deployment reports READY before calling the site live.

## Production deployment
Merge the reviewed Next.js rebuild into main only after all required checks pass. Vercel Git integration should then create the production deployment. Verify the production deployment commit, status, custom domain, and route responses. Do not manually change DNS or domain assignments.

## Custom domain and DNS
If Vercel reports a domain issue, open Project arya-site → Settings → Domains and follow only the exact DNS instructions displayed there. Do not remove unrelated DNS records or change nameservers.

## Environment variables
The portfolio has no required API keys. Do not commit secrets or add browser-exposed API keys.

## Rollback
If the production deployment fails, promote the last known-good production deployment in Vercel. Do not delete old deployments or change DNS as a first response.
