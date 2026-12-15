# Design direction — Developer portfolio

## Tujuan
Portfolio personal satu halaman, bukan dashboard, admin panel, SaaS, atau web app. Pengunjung harus cepat memahami siapa Arya, apa yang sedang dibangun, progres Kawi, dan cara menghubungi.

## Arah visual
- Developer/editorial engineering: terinspirasi dokumentasi teknis, changelog, source diff dan terminal sederhana; bukan butik, agency template, atau cyberpunk.
- Dark graphite: #0E0E0C; panel #161614; garis #2A2A26; teks #EDEAE2; sekunder #8F8B80.
- Satu aksen oranye #FF5B1F untuk status, tautan aktif dan indikator progres.
- Tipografi utama sans tegas dan fungsional. Geist Mono hanya untuk label, metadata, angka dan kode. Hilangkan Instrument Serif/italic dekoratif agar tidak terasa fashion/editorial butik.
- Komposisi sederhana, banyak whitespace, garis tipis, sudut siku. Hindari kartu dekoratif, dashboard panels, command palette, boot screen, theme controls dan widget status yang tidak menambah bukti.

## Struktur
- Header ringkas dengan anchor nav dan switch bahasa.
- Hero: nama, satu kalimat positioning, availability dan CTA.
- Karya: tiga project aktif. Kawi menjadi feature utama dengan progress snapshot yang diberi tanggal.
- Tiap project menampilkan ringkasan, status dan link. Detail peran, masalah, keputusan teknis, stack, diagram dan bukti disimpan dalam native details/summary.
- Tentang/skill disingkat; skill tambahan bisa dibuka.
- Open for work tanpa harga, paket, atau tabel tarif.
- Kontak dengan Telegram, email, GitHub, Instagram dan X.
- Tidak memakai foto profil.

## Konten dan kejujuran
- Kawi progress 8,406/10,000 steps, ~4.41B/5.24B tokens, validation loss 2.3231 adalah snapshot laporan 14 Desember 2026, bukan data live.
- Tidak menyebut Kawi-100M telah dirilis. kawi-tiny hanya checkpoint validasi pipeline.
- kawi-corpus ditampilkan sebagai dataset pendukung model, bukan model terpisah.
- Bot musik dan Roblox tools bukan project aktif.
- Harga jasa tidak ditampilkan. Scope dan penawaran dibahas setelah request diketahui.
- Gemini API dan Groq API bukan skill.
- Tidak ada foto, testimoni, klien, angka uptime, atau metrik palsu.

## Multilingual
- Bahasa utama Indonesia dan versi English di /en.
- Konten inti dipisah dari komponen agar terjemahan bahasa lain dapat ditambahkan tanpa mengubah struktur sumber data.
- Tambahkan hreflang/canonical per locale saat locale lain ditambahkan.

## Interaction and accessibility
- Native HTML links, details/summary dan semantic sections; tidak perlu command palette atau client-side app shell.
- Semua detail dapat dibuka dengan keyboard dan screen reader.
- Reduced motion dihormati; transisi hanya pada hover/focus sederhana.
- Mobile-first, tidak ada horizontal overflow.

## Technical decisions
- Next.js App Router dipakai sebagai static site generator/server renderer. Framework tidak menjadikan portfolio sebagai web app: tidak ada login, dashboard, user state, atau aplikasi interaktif.
- Tailwind CSS untuk build styling; Motion tidak dipakai untuk animasi dekoratif.
