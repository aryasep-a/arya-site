// v9 i18n dictionary — di-import Astro (render default ID) DAN client script (swap EN).
// Nilai boleh mengandung markup terbatas yang ditulis developer (b>, em) — bukan input user.
export type Lang = 'id' | 'en';
export interface Entry { id: string; en: string }
export const dict: Record<string, Entry> = {
  // nav
  'nav.home':    { id: 'Beranda', en: 'Home' },
  'nav.about':    { id: 'Tentang', en: 'About' },
  'nav.work':     { id: 'Proyek', en: 'Work' },
  'nav.skills':   { id: 'Keahlian', en: 'Skills' },
  'nav.journey':  { id: 'Perjalanan', en: 'Journey' },
  'nav.contact':  { id: 'Kontak', en: 'Contact' },
  'nav.status':   { id: 'Open for work', en: 'Open for work' },

  // category labels
  'cat.ai':       { id: 'AI / LLM', en: 'AI / LLM' },
  'cat.data':     { id: 'AI / Data', en: 'AI / Data' },
  'cat.web':      { id: 'Web', en: 'Web' },
  'cat.other':    { id: 'Lainnya', en: 'Others' },

  // hero
  'hero.eyebrow': { id: 'OPEN UNTUK PROYEK TERPILIH — FREELANCE & KOLABORASI', en: 'OPEN FOR SELECT PROJECTS — FREELANCE & COLLABORATION' },
  'hero.h1': { id: 'Saya membangun ide menjadi <em>sesuatu yang nyata.</em>', en: 'I turn ideas into <em>things that work.</em>' },
  'hero.sub': { id: 'Saya developer independen dari Indonesia. Saya merancang dan membangun website, tools, bot, dan software. Saat ini fokus mengembangkan <b>Kawi</b>, model bahasa bilingual yang dilatih dari nol.', en: 'Independent developer from Indonesia. I design and build websites, tools, bots, and software. Currently focused on <b>Kawi</b>, a bilingual language model trained from scratch.' },
  'hero.cta1': { id: 'Jelajahi proyek', en: 'Explore projects' },
  'hero.cta2': { id: 'Lihat studi Kawi', en: 'Explore Kawi' },
  'hero.stat1':   { id: 'Tahun ngoding', en: 'Years coding' },
  'hero.stat2':   { id: 'Proyek terjual', en: 'Projects sold' },
  'hero.stat3':   { id: 'Model AI aktif', en: 'Active AI model' },

  // about
  'about.kicker': { id: 'Tentang', en: 'About' },
  'about.title': { id: 'Mengenal pembuatnya.', en: 'A bit about the builder.' },
  'about.short': { id: 'Saya <b>Arya Septian Anggara</b>, developer independen dari Indonesia. Saya belajar dengan membangun: mulai dari website, bot dan backend, tools game, sampai bereksperimen dengan machine learning. Saya suka memahami sistem sampai ke dasarnya, lalu mengubahnya menjadi sesuatu yang bisa dipakai orang.', en: 'I am <b>Arya Septian Anggara</b>, an independent developer from Indonesia. I learn by building: from websites, bots and backends, to game tools and machine learning experiments. I like understanding systems at their foundations, then turning them into things people can actually use.' },
  'about.p1':     { id: 'Nama saya <b>Arya Septian Anggara</b>. Sejak 2020 saya belajar bikin sendiri: mulai dari HTML, CSS, dan JavaScript native, lanjut Python untuk bot dan data, Lua untuk tools game, dan sekarang seluruh stack di balik sebuah model AI. Saya belajar dengan cara shipping — semua skill saya lahir dari proyek nyata yang dipakai orang nyata, dan saya suka pekerjaan yang tanggung jawabnya saya pegang dari awal sampai akhir.',
                    en: 'My name is <b>Arya Septian Anggara</b>. Since 2020 I\'ve been teaching myself to build: native HTML, CSS and JavaScript first, then Python for bots and data, Lua for game tools, and now the whole stack behind an AI model. I learn by shipping — every skill I have came from a real project that real people used, and I like work where I own the outcome end to end.' },
  'about.f.role': { id: 'Peran', en: 'Role' },
  'about.f.based': { id: 'Domisili', en: 'Based in' },
  'about.f.status': { id: 'Status', en: 'Status' },
  'about.f.v.open': { id: 'Open for work', en: 'Open for work' },
  'about.f.v.kawi': { id: 'Melatih Kawi', en: 'Training Kawi' },

  // work
  'work.kicker':  { id: 'Proyek', en: 'Work' },
  'work.title': { id: 'Hal yang saya bangun.', en: 'Things I have built.' },
  'work.sub': { id: 'Proyek nyata, proses terbuka, dan hasil yang bisa diperiksa.', en: 'Real projects, open process, and work you can inspect.' },
  'work.kawi.desc': { id: 'LLM 100M parameter yang saya bangun dan latih sendiri dari nol — arsitektur, tokenizer, training loop. Bukan fine-tune model orang lain.',
                    en: 'A 100M-parameter LLM I\'m building and training from scratch — architecture, tokenizer, training loop. Not a fine-tune of someone else\'s model.' },
  'work.kawi.status': { id: 'Aktif · training', en: 'Active · training' },
  'work.kawi.cta': { id: 'Lihat perkembangan Kawi →', en: 'See Kawi\'s progress →' },
  'work.kawi.hf': { id: 'Hugging Face ↗', en: 'Hugging Face ↗' },
  'work.corpus.desc': { id: 'Corpus pretraining Kawi — 11,67 miliar token dari 12 bagian data yang telah diproses dan didokumentasikan.',
                    en: 'Kawi\'s pretraining corpus — 11.67 billion tokens across 12 processed and documented data parts.' },
  'work.site.desc': { id: 'Website ini — dibangun, didesain, dan di-deploy sendiri. Statis, ringan, tanpa framework berat.',
                    en: 'This site — designed, built and deployed solo. Static, lightweight, no heavy frameworks.' },
  'work.more.desc': { id: 'Eksperimen, kode bot, dan tools game lainnya — semua terbuka di GitHub.',
                    en: 'Experiments, bot code and other game tools — all public on GitHub.' },
  'work.view':    { id: 'Buka ↗', en: 'View ↗' },
  'work.case': { id: 'Studi proyek', en: 'Project details' },
  'work.proof': { id: 'Lihat bukti', en: 'View proof' },
  'work.source': { id: 'Hugging Face', en: 'Hugging Face' },
  'work.f.all':   { id: 'Semua', en: 'All' },
  'work.f.ai':    { id: 'AI / LLM', en: 'AI / LLM' },
  'work.f.web':   { id: 'Web', en: 'Web' },
  'work.f.other': { id: 'Lainnya', en: 'Others' },
  'work.badge.active': { id: 'Aktif', en: 'Active' },

  // skills
  'skills.kicker': { id: 'Keahlian', en: 'Skills' },
  'skills.title': { id: 'Kemampuan, lewat pekerjaan nyata.', en: 'Capabilities, proven through real work.' },
  'skills.sub': { id: 'Bukan daftar buzzword. Ini area yang pernah saya kerjakan langsung.', en: 'Not a buzzword list. These are areas I have worked on directly.' },
  'skills.web.t': { id: 'Website', en: 'Websites' },
  'skills.web.d': { id: 'Butuh website yang cepat dan benar-benar selesai? Saya bangun statis dengan HTML/CSS/JS dan Astro — seperti website ini.',
                    en: 'Need a website that\'s fast and actually finished? I build static with HTML/CSS/JS and Astro — like this site.' },
  'skills.bot.t': { id: 'Bot & Backend', en: 'Bots & Backend' },
  'skills.bot.d': { id: 'Butuh bot yang tetap hidup? Bot musik Telegram saya jalan ~2 tahun dengan Python, MongoDB, PostgreSQL dan VPS.',
                    en: 'Need a bot that stays alive? My Telegram music bot ran ~2 years on Python, MongoDB, PostgreSQL and VPS.' },
  'skills.game.t': { id: 'Tools game', en: 'Game tools' },
  'skills.game.d': { id: 'Butuh UI/tools Roblox yang enak dipakai? Tools map saya pernah dijual — music UI, emote UI, settings, loading screen.',
                    en: 'Need Roblox UI/tools that feel right? My map tools sold — music UI, emote UI, settings, loading screens.' },
  'skills.ai.t':  { id: 'AI / LLM', en: 'AI / LLM' },
  'skills.ai.d':  { id: 'Mau paham cara model AI dibangun? Saya lagi njalani itu sendiri — dari corpus sampai training loop. Ikuti di halaman Kawi.',
                    en: 'Want to understand how AI models are actually built? I\'m living it — from corpus to training loop. Follow along on the Kawi page.' },

  // journey
  'journey.kicker': { id: 'Perjalanan', en: 'Journey' },
  'journey.title': { id: 'Belajar dengan cara membangun.', en: 'Learning by building.' },
  'journey.2020.t': { id: 'Baris kode pertama', en: 'First lines of code' },
  'journey.2020.b': { id: 'Mulai belajar bikin website dengan HTML & CSS polos, dan gak pernah berhenti bangun.',
                    en: 'Started building websites with plain HTML & CSS — and never really stopped.' },
  'journey.2023.t': { id: 'GitHub & bot pertama', en: 'GitHub & the first bot' },
  'journey.2023.b': { id: 'Belajar bikin bot Telegram dengan menulis ulang repo open-source baris per baris. GitHub jadi sekolah saya: fork, clone, pull, push, commit.',
                    en: 'Learned Telegram bot development by rewriting an open-source repo line by line. GitHub became my school: fork, clone, pull, push, commit.' },
  'journey.2024.t': { id: 'Penghasilan pertama dari kode', en: 'First income from code' },
  'journey.2024.b': { id: 'Dua tahun membangun dan mengurus bot musik Telegram + jasa bot custom. Belajar MongoDB, PostgreSQL, dan administrasi VPS.',
                    en: 'Two years building and running my Telegram music bot + custom bot services. Learned MongoDB, PostgreSQL and VPS administration.' },
  'journey.2025.t': { id: 'Tools game yang laku terjual', en: 'Game tools that sold' },
  'journey.2025.b': { id: 'Pindah ke Roblox & Lua. Bikin dan JUAL map tools — music UI, emote UI, settings, home & loading screen.',
                    en: 'Moved to Roblox & Lua. Built and SOLD map tools — music UI, emote UI, settings, home & loading screens.' },
  'journey.2026.t': { id: 'Gagal. Gagal. Gagal. Kawi.', en: 'Fail. Fail. Fail. Kawi.' },
  'journey.2026.b': { id: 'Awal 2026 saya putuskan: bangun model AI sendiri. Gagal berulang sepanjang tahun — sampai Desember 2026, Kawi akhirnya mulai muncul dan berjalan.',
                    en: 'Early 2026 I set the goal: build my own AI model. Failed over and over across the year — until December 2026, when Kawi first appeared and began running.' },

  // contact
  'contact.kicker': { id: 'Kontak', en: 'Contact' },
  'contact.title': { id: 'Ada sesuatu yang ingin <em>dibangun?</em>', en: 'Have something worth <em>building?</em>' },
  'contact.lead': { id: 'Terbuka untuk proyek website, tools, bot, software, atau kolaborasi. Telegram adalah jalur tercepat untuk menghubungi saya.', en: 'Open to website, tool, bot, software, and collaboration projects. Telegram is the quickest way to reach me.' },
  'contact.copy': { id: 'Salin alamat email', en: 'Copy email address' },
  'contact.copy.hint': { id: 'Alamat email disalin ke clipboard.', en: 'Email address copied to clipboard.' },
  'contact.note': { id: 'Suka ide yang jelas, komunikasi langsung, dan pekerjaan yang benar-benar selesai.', en: 'I value clear ideas, direct communication, and work that gets finished.' },

  // github panel
  'gh.loading':   { id: 'Memuat aktivitas GitHub…', en: 'Loading GitHub activity…' },
  'gh.contribs':  { id: 'kontribusi dalam setahun terakhir', en: 'contributions in the last year' },
  'gh.last':      { id: 'Terakhir aktif', en: 'Last active' },
  'gh.unavailable': { id: 'Kalender kontribusi lagi gak tersedia.', en: 'Contribution calendar unavailable right now.' },
  'gh.acts.unavailable': { id: 'Aktivitas terakhir lagi gak tersedia.', en: 'Recent activity is unavailable right now.' },

  // kawi page
  'kawi.back':    { id: '← Kembali ke beranda', en: '← Back to home' },
  'kawi.kicker':  { id: 'Dossier proyek', en: 'Project dossier' },
  'kawi.h1':      { id: 'Kawi — model bahasa yang saya bangun <em>dari nol</em>.', en: 'Kawi — a language model built <em>from scratch</em>.' },
  'kawi.sub':     { id: 'Bukan fine-tune model orang lain. Arsitektur, tokenizer, corpus, dan training loop — semuanya saya bangun dan pahami sendiri, level demi level.',
                    en: 'Not a fine-tune of someone else\'s model. Architecture, tokenizer, corpus and training loop — I build and understand every layer myself.' },
  'kawi.progress.status': { id: 'MENUNGGU SESI BERIKUTNYA', en: 'AWAITING NEXT SESSION' },
  'kawi.progress.heading': { id: 'Hampir selesai.', en: 'Almost there.' },
  'kawi.progress.body': { id: '8.406 dari 10.000 langkah training selesai. Tersisa 1.594 langkah.', en: '8,406 of 10,000 training steps completed. 1,594 steps remain.' },
  'kawi.progress.tokens': { id: '4,41B / 5,24B TOKEN', en: '4.41B / 5.24B TOKENS' },
  'kawi.progress.note': { id: 'Sesi 4 berhenti normal karena batas waktu setelah kuota GPU mingguan Kaggle habis. Tersisa sekitar 9,3 jam GPU; sesi berikutnya direncanakan setelah reset kuota 20 Desember 2026. Ini snapshot laporan, bukan telemetry live.', en: 'Session 4 ended normally at the time budget after the weekly Kaggle GPU quota was exhausted. About 9.3 GPU hours remain; the next session is planned after the 20 December 2026 quota reset. This is a report snapshot, not live telemetry.' },
  'kawi.snap.title': { id: 'Snapshot terbaru', en: 'Latest snapshot' },
  'kawi.snap.note': { id: 'Snapshot laporan sesi 4 · 14 Desember 2026. Bukan telemetry live. Checkpoint training utama disimpan privat.', en: 'Session 4 report snapshot · 14 December 2026. Not live telemetry. The main training checkpoint is private.' },
  'kawi.s.params': { id: 'Parameter', en: 'Parameters' },
  'kawi.s.step':  { id: 'Langkah training', en: 'Training steps' },
  'kawi.s.tokens': { id: 'Token diproses', en: 'Tokens processed' },
  'kawi.s.val': { id: 'Validation loss (terbaik sejauh ini)', en: 'Validation loss (best so far)' },
  'kawi.s.v.he':  { id: 'HumanEval — jujur: belum lolos evaluasi kode', en: 'HumanEval — honestly: not passing code eval yet' },
  'kawi.s.v.corpus': { id: 'Total token corpus pretraining', en: 'Pretraining corpus tokens' },
  'kawi.timeline.title': { id: 'Perkembangannya', en: 'The progress so far' },
  'kawi.t1.t':    { id: 'Akhir 2025 — Turun ke lubang kelinci', en: 'Late 2025 — Down the rabbit hole' },
  'kawi.t1.b':    { id: 'Mulai serius belajar cara kerja model AI dari balik kapnya: paper, tokenisasi, attention.',
                    en: 'Started seriously learning how AI models work under the hood: papers, tokenization, attention.' },
  'kawi.t2.t':    { id: '2026 — Gagal berulang', en: '2026 — Failing repeatedly' },
  'kawi.t2.b':    { id: 'Banyak run yang collapse dan desain yang diulang dari awal. Di sini saya belajar apa yang bikin training run gagal — dan itu pelajaran paling mahal sekaligus paling berguna.',
                    en: 'Many collapsed runs and redesigned architectures. This is where I learned what makes a training run fail — the most expensive and most useful lesson.' },
  'kawi.t3.t':    { id: 'Mid–akhir 2026 — Arsitektur klik', en: 'Mid–late 2026 — The architecture clicked' },
  'kawi.t3.b':    { id: 'Desain model akhirnya konsisten. Corpus kawi-corpus dibangun dari nol sebagai fondasi data.',
                    en: 'The model design finally held. The kawi-corpus was built from zero as the data foundation.' },
  'kawi.t4.t':    { id: 'Desember 2026 — Kawi mulai muncul dan berjalan', en: 'December 2026 — Kawi first appears and begins running' },
  'kawi.t4.b':    { id: 'Kawi mulai muncul dan berjalan pada Desember 2026. Checkpoint training Kawi-100M disimpan di repo Hugging Face privat; sesi pretraining berjalan bertahap dan dapat dilanjutkan dari checkpoint.',
                    en: 'Kawi first appeared and began running in December 2026. The Kawi-100M training checkpoint is stored in a private Hugging Face repository; pretraining runs in sessions and resumes from checkpoints.' },
  'kawi.t5.t':    { id: 'Sesi 4 selesai — 8.406 / 10.000 langkah (84%)', en: 'Session 4 complete — 8,406 / 10,000 steps (84%)' },
  'kawi.t5.b':    { id: 'Total 4,41B dari 5,24B token telah diproses. Validation loss 2.3231 menjadi yang terbaik sejauh ini. Sesi berhenti normal karena time budget setelah kuota GPU mingguan Kaggle habis, bukan karena error. Tersisa 1.594 langkah (±9,3 jam GPU); sesi terakhir direncanakan setelah reset kuota 20 Desember 2026.',
                    en: 'A total of 4.41B of 5.24B tokens have been processed. Validation loss 2.3231 is the best so far. The session stopped normally at its time budget after the weekly Kaggle GPU quota ran out, not because of an error. 1,594 steps remain (about 9.3 GPU hours); the final session is planned after the 20 December 2026 quota reset.' },
  'kawi.next.title': { id: 'Rencana selanjutnya', en: 'What\'s next' },
  'kawi.next.1':  { id: 'Lanjutkan 1.594 langkah terakhir setelah reset kuota GPU Kaggle pada 20 Desember.', en: 'Run the final 1,594 steps after the Kaggle GPU quota resets on 20 December.' },
  'kawi.next.2':  { id: 'Verifikasi checkpoint akhir dan jalankan evaluasi pasca-training: loss, bpb per sumber, benchmark, dan sampel generation.', en: 'Verify the final checkpoint and run post-training evaluation: loss, per-source bpb, benchmarks and generation samples.' },
  'kawi.next.3':  { id: 'Tinjau gate rilis v0.5.0 Base berdasarkan eval.json final. Validation loss training saja bukan gate rilis.', en: 'Review the v0.5.0 Base release gate using the final eval.json. Training validation loss alone is not the release gate.' },
  'kawi.next.4':  { id: 'Publikasikan checkpoint baru + catatan prosesnya, terbuka.', en: 'Publish new checkpoints + open process notes.' },
  'kawi.links.title': { id: 'Cek sendiri', en: 'Verify it yourself' },
  'kawi.links.sub': { id: 'Artefak publik dapat diperiksa di Hugging Face dan GitHub. Checkpoint training aktif tetap privat.',
                    en: 'Public artifacts can be inspected on Hugging Face and GitHub. The active training checkpoint remains private.' },
  'kawi.link.model': { id: 'Checkpoint tiny untuk validasi pipeline; bukan bobot Kawi-100M aktif.', en: 'Tiny checkpoint for pipeline validation; not the active Kawi-100M weights.' },
  'kawi.link.data':  { id: 'Lihat dataset kawi-corpus', en: 'View the kawi-corpus dataset' },
  'kawi.cta.title': { id: 'Mau ikuti perkembangannya?', en: 'Want to follow along?' },
  'kawi.cta.sub':  { id: 'Saya posting update saat ada langkah penting — atau ngobrol soalnya langsung sama saya.',
                    en: 'I post updates at every milestone — or just talk to me about it directly.' },

  'sec.work': { id: '01 — Pekerjaan', en: '01 — Selected work' },
  'sec.about': { id: '02 — Orang di baliknya', en: '02 — The person' },
  'sec.skills': { id: '03 — Kemampuan', en: '03 — Capabilities' },
  'sec.journey': { id: '04 — Proses', en: '04 — The process' },
  'sec.contact': { id: '05 — Kontak', en: '05 — Contact' },
  'hero.place': { id: 'Tangerang, Indonesia', en: 'Tangerang, Indonesia' },
  'hero.role': { id: 'Developer independen', en: 'Independent developer' },
  'fact.since': { id: 'Sejak', en: 'Since' },
  'fact.focus': { id: 'Fokus', en: 'Focus' },
  'fact.status': { id: 'Status', en: 'Status' },
  'fact.since.v': { id: '2020', en: '2020' },
  'fact.focus.v': { id: 'Web · Sistem · AI', en: 'Web · Systems · AI' },
  'fact.status.v': { id: 'Terbuka untuk kerja', en: 'Open for work' },
  'about.side': { id: 'Sedikit konteks di balik pekerjaannya.', en: 'A little context behind the work.' },
  'about.role.l': { id: 'Peran', en: 'Role' },
  'about.role.v': { id: 'Developer independen', en: 'Independent developer' },
  'about.based.l': { id: 'Domisili', en: 'Based in' },
  'about.based.v': { id: 'Tangerang, Indonesia', en: 'Tangerang, Indonesia' },
  'about.work.l': { id: 'Sedang dikerjakan', en: 'Working on' },
  'about.work.v': { id: 'Software · AI · Web', en: 'Software · AI · Web' },
  'journey.side': { id: 'Yang berhasil dibangun, yang gagal, dan yang menyusul.', en: 'What got built, what broke, and what came next.' },
  'work.reportLabel': { id: 'Laporan pretraining', en: 'Pretraining report' },
  'work.reportDate': { id: '14 Desember 2026', en: '14 December 2026' },
  'work.stepsLabel': { id: 'dari 10.000 langkah', en: 'of 10,000 steps' },
  'work.tokensLabel': { id: 'dari 5,24 miliar token', en: 'of 5.24 billion tokens' },
  'work.snapshotNote': { id: 'Snapshot laporan. Bukan telemetry langsung.', en: 'A recorded snapshot. Not live telemetry.' },
  'work.open.dataset': { id: 'Dataset', en: 'Dataset' },
  'work.open.source': { id: 'Sumber', en: 'Source' },
  'work.open.profile': { id: 'Profil', en: 'Profile' },
  'work.open.repo': { id: 'Repositori', en: 'Repository' },
  'work.open.model': { id: 'Halaman model', en: 'Model page' },
  'contact.top': { id: 'Saluran terbuka', en: 'Open channel' },
  'footer.built': { id: 'Dibangun sendiri · Tangerang', en: 'Built independently · Tangerang' },
  'footer.source': { id: 'Sumber', en: 'Source' },
  'nav.menu': { id: 'Menu', en: 'Menu' },
  'nav.close': { id: 'Tutup', en: 'Close' },
  'notfound.kicker': { id: 'Halaman tidak ada', en: 'Page not found' },
  'notfound.body': { id: 'Halaman ini belum ada. Beberapa ide memang sebaiknya tetap jadi draft.', en: 'This page does not exist. Some ideas are better left as drafts.' },
  'notfound.back': { id: 'Kembali ke beranda', en: 'Back to home' },
  'kawi.res.source': { id: 'Arsitektur, pipeline training, evaluasi, dan dokumentasi.', en: 'Architecture, training pipeline, evaluation, and documentation.' },
  'kawi.dossier': { id: 'Catatan proyek · 001', en: 'Project note · 001' },
  'kawi.sec.snap': { id: '01 — Pengukuran', en: '01 — Measurements' },
  'kawi.sec.log': { id: '02 — Catatan', en: '02 — Development log' },
  'kawi.sec.next': { id: '03 — Rencana', en: '03 — Roadmap' },
  'kawi.sec.links': { id: '04 — Artefak', en: '04 — Public artifacts' },
  'kawi.slogan': { id: 'Dari penyair, jadi mesin.', en: 'From poet to machine.' },

  'palette.hint': { id: 'Cari cepat', en: 'Quick nav' },
};

export const LS_KEY = 'lang';
export let current: Lang = 'id';

export function getLang(): Lang { return current; }
export function t(key: string): string {
  const e = dict[key];
  if (!e) return key;
  return e[current];
}
export function applyLang(lang: Lang): void {
  current = lang === 'en' ? 'en' : 'id';
  try { localStorage.setItem(LS_KEY, current); } catch { /* private mode */ }
  document.documentElement.lang = current;
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('[data-i18n]'))) {
    const key = el.getAttribute('data-i18n');
    if (!key || !dict[key]) continue;
    el.innerHTML = dict[key][current];
  }
  document.dispatchEvent(new CustomEvent('langchange', { detail: current }));
}
export function initI18n(): void {
  let stored: string | null = null;
  try { stored = localStorage.getItem(LS_KEY); } catch { /* private mode */ }
  if (stored === 'en') applyLang('en');
  const sw = document.getElementById('lang-switch');
  sw?.addEventListener('click', () => {
    applyLang(current === 'id' ? 'en' : 'id');
  });
  document.addEventListener('langchange', () => {
    sw?.setAttribute('data-lang', current);
  });
  sw?.setAttribute('data-lang', current);
}
