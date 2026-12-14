# Deployment — Vercel only

## Kondisi saat rebuild
- Vercel project yang ditemukan: `arya-site`.
- Project ID: `prj_Vj7hpYUe5GHQGazX5DOYHbMpk0PQ`.
- Team ID: `team_CEUVzIKwpSD80Hj3DMcUjDZE`.
- Domain `aryaseptian.my.id` sudah tercatat pada project Vercel.
- Framework preset sudah disetel ke Next.js, Node 22.x, build command `npm run build`, dan output directory mengikuti default Next.js.
- Branch kerja rebuild: `rebuild`. Jangan jadikan branch ini production sebelum preview dan pemeriksaan selesai.

## Preview deployment
1. Pastikan project Vercel terhubung ke repository `aryasep-a/arya-site`.
2. Framework preset: **Next.js**.
3. Root Directory: repository root.
4. Install Command: default Vercel (`npm install`).
5. Build Command: `npm run build`.
6. Node.js: 22.x.
7. Push/pilih branch `rebuild` untuk preview. Pastikan targetnya Preview, bukan Production.
8. Uji preview di desktop dan perangkat mobile sebelum promosi.

## Production
Jangan arahkan production branch ke `rebuild` sebelum disetujui setelah preview. Setelah siap, merge PR ke `main` melalui GitHub, lalu biarkan integrasi Vercel membangun deployment production. Jangan gunakan GitHub Pages, Netlify, Cloudflare Pages, atau VPS untuk hosting website portfolio ini.

## Custom domain dan DNS (manual)
Domain `aryaseptian.my.id` sudah tercantum di project Vercel. Pemilik domain perlu memeriksa:
1. Vercel → Project `arya-site` → Settings → Domains.
2. Pastikan `aryaseptian.my.id` terpasang pada Production environment dan statusnya Valid.
3. Jika Vercel menampilkan instruksi DNS, lakukan perubahan hanya untuk domain utama sesuai record yang ditampilkan Vercel.
4. Jangan mengubah record DNS untuk `ai.aryaseptian.my.id`. Subdomain NEXORA AI harus tetap menuju servernya sendiri.
5. Jangan mengganti nameserver atau menghapus record yang tidak berkaitan dengan domain utama.

Jangan menyalin nilai A/CNAME dari dokumentasi lama. Gunakan record yang ditampilkan Vercel untuk domain dan akun yang sedang dipakai.

## Environment variables
- Saat ini tidak ada API key yang diperlukan oleh portfolio inti.
- Jangan memasukkan Gemini/Groq key ke client atau repository.
- Widget Tanya AI sengaja tidak diaktifkan pada rebuild inti.
- Jika fitur server-side ditambahkan di masa depan, buat environment variable di Vercel Project Settings → Environment Variables dan gunakan hanya pada server runtime.

## Rollback
Jika deployment production baru bermasalah, buka Vercel → Deployments dan promote deployment production terakhir yang diketahui baik. Jangan menghapus deployment atau domain lama sebelum versi baru diverifikasi.

## Checklist sebelum rilis
- [ ] Preview branch `rebuild` berstatus Ready.
- [ ] Cek viewport 360, 768, 1280 px.
- [ ] Jalankan lint, typecheck, build dan Playwright.
- [ ] Lighthouse: seluruh kategori minimal 95 dan LCP di bawah 2 detik.
- [ ] Periksa title, metadata, Open Graph, sitemap, robots dan JSON-LD.
- [ ] Pastikan link proyek dan kontak benar.
- [ ] Isi harga paket sebelum menghapus TODO. WhatsApp sengaja tidak disediakan.
- [ ] Pastikan domain utama saja yang diarahkan ke production.
- [ ] Pastikan `ai.aryaseptian.my.id` tidak berubah.
