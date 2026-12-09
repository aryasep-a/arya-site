# arya-site

Portfolio satu halaman milik **Arya Septian Anggara** — [aryaseptian.my.id](https://aryaseptian.my.id).
Astro static + custom CSS (Satoshi, Fontshare) + 1 serverless function, di-deploy ke Vercel.

## Struktur

- `src/pages/index.astro` — satu halaman: hero / about (avatar SVG) / works / skills / journey / GitHub activity / contact
- `src/pages/404.astro` — 404 kustom (noindex)
- `src/layouts/Layout.astro` — SEO meta, OG/Twitter card, JSON-LD Person, boot script
- `src/components/` — SiteHeader (nav `/#...`), SiteFooter
- `src/scripts/main.ts` — nav mobile (Escape/outside-click), reveal on-scroll, command palette (Ctrl/Cmd+K), GitHub activity
- `src/styles/global.css` — semua token & styling (satu sumber; tidak ada token system kedua)
- `api/contrib.js` — serverless GET GitHub contribution calendar (GraphQL, `GH_TOKEN`), edge-cache 1 jam
- `public/boot.js` — menandai `html.js` agar reveal hanya aktif saat JS jalan; tanpa JS situs tetap terbaca penuh

## Env

| Var | Dipakai oleh | Catatan |
|---|---|---|
| `GH_TOKEN` | `api/contrib.js` | GitHub token (read-only cukup) untuk GraphQL contributions |

Tidak ada endpoint lain. `chat/demo/learn` dihapus dari produksi (backup: branch `backup-orphan-apis`).

## QA sebelum push

1. `npx astro check` — 0 error
2. `npm run build`
3. `vercel deploy --yes` (preview) → verifikasi interaksi di URL preview
4. Push `main` = deploy produksi (selalu konfirmasi ke owner dulu)
