# arya-site

Portfolio **Arya Septian Anggara** — [aryaseptian.my.id](https://aryaseptian.my.id).
Astro static, dibangun ulang dari nol di v9 ("Dossier Editorial"), di-deploy ke Vercel.

## Stack

- Astro (static output) + 1 serverless function (`api/contrib.js`)
- Font self-hosted via Fontsource: Fraunces Variable (display), Space Grotesk Variable (body), JetBrains Mono (data)
- Tanpa framework berat, tanpa tracker pihak ketiga (hanya Vercel Analytics)

## Struktur

- `src/pages/index.astro` — satu halaman: cover / 01 tentang / 02 proyek (ledger) / 03 keahlian / 04 perjalanan / 05 kontak (full-bleed)
- `src/pages/kawi.astro` — halaman detail proyek Kawi (snapshot, timeline, rencana)
- `src/pages/404.astro` — 404 kustom (noindex)
- `src/data/site.ts` — data proyek/skill/journey/kawi (semua link terverifikasi)
- `src/data/i18n.ts` — kamus ID/EN (ID = default; di-import Astro untuk render statis DAN client script untuk swap EN)
- `src/scripts/main.ts` — nav mobile, reveal (gated `html.js`), rail-dots, command palette (Ctrl/Cmd+K), GitHub activity, filter proyek
- `src/styles/global.css` — design system (satu sumber token)
- `api/contrib.js` — GET GitHub contribution calendar (GraphQL, `GH_TOKEN`), edge-cache 1 jam
- `public/boot.js` — menandai `html.js`; tanpa JS situs tetap terbaca penuh

## Bahasa

Default Bahasa Indonesia (di-render server-side). Tombol ID/EN di tengah topbar menukar teks client-side + localStorage, `<html lang>` ikut diubah.

## Env

| Var | Dipakai oleh | Catatan |
|---|---|---|
| `GH_TOKEN` | `api/contrib.js` | PAT read-only untuk GraphQL contributions |

## Perintah

```bash
npm ci
npm run dev      # dev server
npm run build    # build statis ke dist/
npm run preview  # serve dist/ (api/ tidak jalan di preview)
```

Deploy: CLI (`vercel deploy`) — git push tidak memicu deploy otomatis. Production release selalu melalui persetujuan owner.
