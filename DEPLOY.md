# Deployment — Vercel only

## Current setup
- Repository: aryasep-a/arya-site.
- Vercel project: arya-site.
- Domain intended for this portfolio: aryaseptian.my.id.
- Work branch: rebuild. Keep it as Preview until review is complete.
- Framework: Next.js. Node.js 22.x. Build command: npm run build. Output: Next.js default.
- Do not deploy this portfolio to GitHub Pages, Netlify, Cloudflare Pages, a VPS, or any second hosting provider.

## Preview deployment
1. In Vercel, confirm the project is connected to GitHub repository aryasep-a/arya-site.
2. Framework preset: Next.js.
3. Root Directory: repository root.
4. Install Command: npm install (or Vercel default).
5. Build Command: npm run build.
6. Node.js version: 22.x.
7. Push/select branch rebuild and confirm the deployment is a Preview, not Production.
8. Test the Preview on desktop and mobile before promotion.

## Production
Do not change the production branch to rebuild before the Preview has passed review. When ready, merge a reviewed pull request into main and let the Vercel Git integration create the production deployment. Do not change the existing production domain assignment without owner approval.

## Custom domain and DNS (manual owner action)
1. Open Vercel → Project arya-site → Settings → Domains.
2. Confirm aryaseptian.my.id is attached to the intended Production environment and reports Valid.
3. If Vercel displays DNS instructions, apply only the exact records it shows for this domain.
4. Do not change nameservers or remove unrelated DNS records.
5. Do not modify unrelated subdomains while configuring the portfolio domain.
6. Do not copy old A/CNAME values from documentation. Use the records shown in the current Vercel project.

## Environment variables
- The core portfolio currently requires no API key.
- Do not commit secrets or place API keys in browser/client code.
- The optional “Tanya AI” feature is not included in the core rebuild.
- If a server-side feature is added later, configure its secret under Vercel → Project Settings → Environment Variables and read it only in server runtime.

## Rollback
If a production deployment fails, open Vercel → Deployments and promote the last known-good production deployment. Do not delete old deployments or change domain settings as a first response.

## Release checklist
- [ ] Preview for branch rebuild reports Ready.
- [ ] Check viewport widths 360, 768 and 1280 px.
- [ ] Run lint, typecheck, build and Playwright.
- [ ] Record Lighthouse results; verify all four categories are at least 95 and LCP is below 2 seconds.
- [ ] Verify metadata, Open Graph, sitemap, robots and JSON-LD.
- [ ] Verify all three project links and contact links.
- [ ] Replace service-price TODO only after prices are decided.
- [ ] Confirm domain assignment before promoting to Production.
