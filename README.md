# arya-site v3

Rebuild total dari nol. Static murni: HTML + CSS + vanilla JS, **tanpa framework, tanpa build step**.

- Domain: https://aryaseptian.my.id
- Identitas yang dipertahankan dari situs lama: nama, email, dan tautan sosial.
- Konten proyek hanya dari `INVENTORY_EVIDENCE_VERIFIED.md` (dokumen bukti situs lama) — item WIP dilabeli WIP.

## Struktur

- `index.html` — satu halaman (hero, karya, tentang, kontak)
- `styles.css` — tema light editorial (paper, ink, oranye), serif display + grotesk + mono
- `script.js` — reveal on scroll + tombol salin email
- `favicon.svg`

## Deploy

Vercel project ter-link ke repo ini; push ke `main` otomatis deploy.

## Catatan perubahan dari v2 (Astro)

- Framework Astro 5 + React islands + Tailwind + Motion diganti static vanilla — build time 0, tanpa npm install.
- `/kawi-demo` dan `POST /api/kawi` (proxy Kawi) dihapus dalam rebuild total ini. Demo Kawi tetap bisa dihidupkan lagi sebagai halaman statis terpisah kalau dibutuhkan.
- Angka proyek (val loss, token, dll) disalin dari dokumen bukti, bukan dikarang.
