# arya-site

Portfolio Arya Septian Anggara.

- Production: https://aryaseptian.my.id
- Repository: https://github.com/aryasep-a/arya-site

Satu situs, satu host. Production hanya di Vercel. GitHub Pages tidak dipakai.

## Struktur

- `src/pages/index.astro` — beranda
- `src/pages/kawi.astro` — catatan proyek Kawi
- `src/pages/404.astro` — halaman tidak ditemukan
- `src/data/site.ts` — proyek, kemampuan, linimasa, kontak
- `src/data/i18n.ts` — salinan Indonesia dan Inggris
- `src/styles/global.css` — token dan tata letak
- `src/scripts/main.ts` — bahasa, menu, salin email
- `vercel.json` — redirect lama dan header keamanan

## Menjalankan

```bash
npm ci
npm run dev
npm run build
```

Build menjalankan pemeriksaan Astro, QA, lalu menulis `dist/`.

## Deploy

Push ke `main` memicu CI dan deployment production Vercel. Domain `aryaseptian.my.id` dan `www` sudah mengarah ke proyek Vercel yang sama.
