# Arya Portfolio

Portfolio pribadi Arya Septian Anggara, dibangun dengan Astro dan TypeScript.

- **Production:** https://aryaseptian.my.id
- **Repository:** https://github.com/aryasep-a/arya-site
- **Hosting production:** Vercel
- **Source of truth:** branch `main` di GitHub

## Arsitektur deployment

```text
GitHub repository
  ├─ Pull request / feature branch → Vercel Preview
  ├─ GitHub Actions → type check + QA + production build
  └─ merge ke main → Vercel Production
                         └─ aryaseptian.my.id
```

GitHub menyimpan source code dan menjalankan pemeriksaan CI. Vercel adalah satu-satunya host production. GitHub Pages bukan jalur deployment untuk situs ini.

Konfigurasi proyek Vercel:

- Framework preset: Astro
- Node.js: 22.x (selaras dengan `.nvmrc`)
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: repository root
- Production branch: `main`

Setiap pull request seharusnya mendapat URL Preview Vercel. Merge ke `main` memicu deployment production. Jangan menambahkan workflow GitHub Pages atau mengarahkan domain production ke GitHub Pages.

## Struktur source

- `src/pages/index.astro` — homepage dan section portfolio
- `src/pages/kawi.astro` — halaman studi proyek Kawi
- `src/pages/404.astro` — halaman tidak ditemukan
- `src/components/` — header, section heading, dan footer
- `src/layouts/Layout.astro` — document shell, metadata, dan structured data
- `src/data/site.ts` — data proyek, keahlian, perjalanan, dan kontak
- `src/data/i18n.ts` — konten Indonesia dan Inggris
- `src/scripts/main.ts` — navigasi, status halaman/scroll, dan salin email
- `src/styles/global.css` — design tokens, layout, responsive styles, dan motion
- `api/contrib.js` — endpoint kalender kontribusi GitHub (memerlukan env `GH_TOKEN`)
- `vercel.json` — build output, redirect legacy, dan security headers
- `scripts/qa.mjs` — pemeriksaan regresi statis

## Development

Gunakan Node.js 22.x.

```bash
npm ci
npm run dev
```

Validasi sebelum pull request:

```bash
npm run check
npm run qa
npm run build
```

`npm run build` sudah menjalankan type check dan QA sebelum menghasilkan `dist/`.

## Domain

Domain apex `aryaseptian.my.id` sudah terpasang dan terverifikasi di proyek Vercel. DNS dikelola di registrar, bukan di repository. Jangan menghapus atau mengganti record DNS yang sudah aktif tanpa memeriksa instruksi domain di dashboard Vercel terlebih dahulu.

Subdomain `www` belum dicatat sebagai domain production terpisah pada proyek saat audit terakhir. Tambahkan hanya jika memang ingin mendukung redirect `www` ke domain apex, lalu ikuti record DNS yang ditampilkan Vercel.

## Release checklist

1. Buka pull request ke `main`.
2. Pastikan GitHub Actions CI lulus.
3. Periksa URL Preview Vercel di desktop dan mobile.
4. Uji homepage, halaman Kawi, 404, navigasi, pergantian bahasa, dan salin email.
5. Merge ke `main` setelah preview tervalidasi.
6. Pastikan deployment production Vercel berstatus `READY` dan domain apex mengarah ke deployment terbaru.
7. Periksa response header keamanan dan canonical URL setelah rilis.
