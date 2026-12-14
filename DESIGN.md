# DESIGN.md — Operator Console

## Direction
Portfolio sebagai ruang kerja seorang independent builder. Fokusnya bukan dashboard dekoratif, melainkan bukti proses: tiga case file yang bisa diperiksa, alur sistem, stack yang benar-benar dipakai, dan kanal kontak yang jelas.

## Visual system
- Dark-first warm graphite: canvas #0E0E0C, panel #161614, line #2A2A26, primary text #EDEAE2, secondary text #8F8B80.
- Satu aksen: orange #FF5B1F. Pakai hemat untuk status, link aktif, satu kata judul, garis fokus dan kursor terminal.
- Light mode adalah warm paper: canvas #F2EEE6, tinta #14130F, panel dari turunan warna kertas, aksen tetap orange yang sama.
- Untuk teks aksen kecil pada mode terang, gunakan turunan lebih gelap dari hue orange hanya bila kontras AA membutuhkannya. Itu bukan aksen kedua.
- Ikuti prefers-color-scheme pada kunjungan pertama; simpan pilihan manual pengguna.
- Hindari gradient, glassmorphism, glow, blob, orb, bayangan dekoratif dan sudut rounded besar.
- Garis tipis, sudut siku, label mono kecil yang tetap terbaca, dan whitespace yang disengaja. Gunakan komposisi 12 kolom pada layar lebar dan langgar grid di beberapa titik.

## Typography
- Display: Bricolage Grotesque untuk nama dan heading besar.
- UI, label, path, indeks dan kode: Geist Mono.
- Body: Instrument Sans.
- Aksen italic: Instrument Serif, hanya satu-dua kata pada heading besar.
- Font dimuat melalui next/font dan di-host di hasil build.
- Ukuran fluid memakai clamp(). Hindari label yang terlalu kecil pada viewport 360px.

## Signature patterns
- Hero: nama uppercase berukuran besar berdampingan dengan terminal profil.
- Terminal memuat fakta: nama, lokasi, stack dan fokus saat ini. Konten tetap tersedia untuk screen reader; animasi ketikan tidak boleh menjadi satu-satunya cara membaca informasi.
- Boot sequence singkat, dapat dilewati, selesai kurang dari 1,2 detik, tidak berulang setelah kunjungan pertama, dan dilewati pada prefers-reduced-motion.
- Command palette dapat dibuka dengan Ctrl/Cmd+K dan tombol yang terlihat di layar sentuh.
- Tepat tiga case file: Kawi, kawi-corpus, dan Arya Portfolio. Setiap case file punya komposisi berbeda dan diagram arsitektur SVG inline.
- Diagram hanya menggambarkan alur yang didukung repository atau dokumentasi. Jangan menambahkan metrik, komponen runtime, atau hubungan yang tidak terbukti.
- Status panel hanya berisi ketersediaan menerima inquiry website, lokasi, dan jam lokal Tangerang. Tidak ada uptime atau jumlah pengguna.
- Bagian jasa memuat landing page, profil bisnis dan katalog produk. Harga tetap TODO sampai ditentukan pemilik.
- Kontak memprioritaskan Telegram dan email, diikuti profil publik yang terverifikasi. Tidak ada WhatsApp atau deretan ikon sosial.

## Layout and interaction rules
- Urutan: Hero, Karya Terpilih, Stack & Cara Kerja, Jasa, Tentang, Kontak, Footer.
- Nomor section, path proyek dan metadata menggunakan mono.
- Project rows memakai hover transition singkat dan navigasi anchor yang smooth; semuanya mengikuti prefers-reduced-motion. Motion hanya dimuat secara lazy saat command palette dibuka.
- Konten inti dirender statis/server-side. Hanya kontrol interaktif yang membutuhkan JavaScript.
- Semua kontrol punya focus state terlihat, accessible name, semantic HTML dan navigasi keyboard.
- Mobile-first dari 360px sampai layar lebar. Tidak boleh ada horizontal overflow.
- SVG harus responsif, punya label aksesibel dan tidak menjadi satu-satunya sumber penjelasan.

## Content rules
- Bahasa utama Indonesia, santai-profesional, spesifik dan tidak memakai jargon kosong.
- Struktur i18n disiapkan untuk Indonesia dan English; English dapat dilengkapi tanpa mengubah sumber data project.
- Hanya tiga karya aktif yang tampil. Bot musik, Roblox tools dan eksperimen lama masuk pengalaman/skill historis saja, bukan project aktif.
- Gemini API, Groq API dan layanan serupa bukan skill. Cantumkan kemampuan seperti API integration atau prompt engineering hanya bila didukung pengalaman.
- Status Kawi menggunakan tanggal snapshot. kawi-tiny harus dijelaskan sebagai checkpoint validasi pipeline, bukan model 100M siap pakai.
- Tidak ada angka uptime, user, revenue, klien, testimoni, harga atau hasil bisnis yang tidak terbukti.

## Performance decisions
- Next.js App Router, TypeScript, Tailwind CSS dan Motion.
- Native SVG dipakai untuk diagram agar tidak menambah dependency visualisasi.
- Next.js experimental inlineCss diaktifkan sebagai trade-off untuk mengurangi request CSS render-blocking. Periksa ulang saat upgrade Next.js karena opsi ini eksperimental.
- CI menjalankan lint, typecheck, production build, Playwright dan Lighthouse. Target Lighthouse 95+ untuk empat kategori dan LCP di bawah 2 detik harus dibuktikan dari hasil run, bukan dianggap tercapai hanya karena konfigurasi target tersedia.

## Open decisions / TODO
- Harga paket jasa belum ditentukan.
- Handle X/Twitter belum dikonfirmasi dan tidak ditampilkan sebagai link aktif.
- Foto profil belum tersedia; jangan gunakan foto stok atau avatar buatan seolah foto asli.
- Widget Tanya AI tidak termasuk rilis inti. Jika dibuat kelak, API key hanya di server environment dan route harus punya rate limit.
