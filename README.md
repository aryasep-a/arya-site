# Arya Operator Console

Portfolio pribadi Arya Septian Anggara. Dibangun ulang dengan Next.js App Router, TypeScript, Tailwind CSS, dan Motion. Deployment hanya melalui Vercel.

- Website: https://aryaseptian.my.id
- Repository: https://github.com/aryasep-a/arya-site
- Deployment branch untuk rebuild: `rebuild`
- Branch produksi yang sudah ada: `main`

## Menjalankan lokal

Gunakan Node.js 22.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Pemeriksaan

```bash
npm run lint
npm run typecheck
npm run build
npm run start
npm run test:e2e
```

Playwright membutuhkan Chromium. Instal dengan:

```bash
npx playwright install chromium
```

CI juga menjalankan Lighthouse pada build production dan menguji target skor minimal 95 untuk semua kategori serta LCP di bawah 2 detik.

## Struktur folder

- `src/app/` — App Router, layout, halaman, metadata, sitemap, robots dan Open Graph image.
- `src/components/` — terminal, status, command palette, theme toggle, case file dan diagram.
- `src/content/site.ts` — identitas, navigasi, stack, proses jasa.
- `src/content/projects.ts` — data case file dan status proyek.
- `src/content/i18n.ts` — kamus Indonesia dan English untuk perluasan bahasa.
- `tests/` — tes browser Playwright.
- `scripts/assert-lighthouse.mjs` — validasi skor Lighthouse CI.
- `content/facts.md` — inventaris fakta dan catatan verifikasi sumber.
- `DESIGN.md` — sistem desain dan keputusan.
- `DEPLOY.md` — langkah deployment dan konfigurasi manual.

## Mengubah konten

Edit `src/content/site.ts` untuk identitas, email, tautan, stack dan alur jasa. Edit `src/content/projects.ts` untuk deskripsi, status, stack, diagram dan tautan proyek. Jangan mengubah status menjadi LIVE atau menambahkan URL sebelum dapat diverifikasi. Detail yang belum ada sengaja ditandai TODO.

Untuk menambah bahasa, lengkapi kamus di `src/content/i18n.ts` dan hubungkan locale switcher pada header. Bahasa default saat ini adalah Indonesia.

## Deployment

Vercel adalah satu-satunya target. Lihat `DEPLOY.md` untuk menghubungkan branch, preview, custom domain dan langkah DNS manual.
