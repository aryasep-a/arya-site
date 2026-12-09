// v7 i18n — default Bahasa Indonesia (HTML statis sudah ID), EN via switch.
// Nilai boleh mengandung markup terbatas yang ditulis developer (b>, span.grad) — bukan input user.
export type Lang = 'id' | 'en';

const dict: Record<string, Record<Lang, string>> = {
  // nav
  'nav.about':    { id: 'Tentang', en: 'About' },
  'nav.work':     { id: 'Proyek', en: 'Work' },
  'nav.skills':   { id: 'Keahlian', en: 'Skills' },
  'nav.journey':  { id: 'Perjalanan', en: 'Journey' },
  'nav.contact':  { id: 'Kontak', en: 'Contact' },
  'nav.status':   { id: 'Open for work', en: 'Open for work' },

  // hero spec rail
  'rail.status.k': { id: 'Status', en: 'Status' },
  'rail.status.v': { id: 'Terbuka untuk kerja', en: 'Open for work' },
  'rail.role.k':  { id: 'Peran', en: 'Role' },
  'rail.base.k':  { id: 'Domisili', en: 'Based in' },
  'rail.focus.k': { id: 'Fokus', en: 'Focus' },
  'rail.focus.v': { id: 'Website · Bot · AI', en: 'Websites · Bots · AI' },
  'rail.now.k':   { id: 'Sedang', en: 'Now' },
  'rail.now.v':   { id: 'Melatih Kawi', en: 'Training Kawi' },
  'rail.since.k': { id: 'Ngoding sejak', en: 'Coding since' },

  // hero
  'hero.eyebrow': { id: 'Open for work — freelance &amp; kolaborasi', en: 'Open for work — freelance &amp; collaboration' },
  'hero.h1':      { id: 'Saya Arya — saya bangun <span class="grad">website, bot, dan model AI</span> dari nol.',
                    en: 'I\'m Arya — I build <span class="grad">websites, bots, and AI models</span> from scratch.' },
  'hero.sub':     { id: 'Developer indie dari Indonesia. 6+ tahun belajar lewat shipping: bot Telegram yang jalan setahun penuh, tools Roblox yang laku terjual, dan sekarang <b>Kawi</b> — model bahasa yang saya latih sendiri.',
                    en: 'An indie developer from Indonesia. 6+ years of learning by shipping: a Telegram bot that ran a full year, Roblox tools people paid for, and now <b>Kawi</b> — a language model I\'m training myself.' },
  'hero.cta1':    { id: 'Lihat proyek', en: 'See my work' },
  'hero.cta2':    { id: 'Perkembangan Kawi', en: 'Kawi\'s progress' },
  'hero.stat1':   { id: 'Tahun ngoding', en: 'Years coding' },
  'hero.stat2':   { id: 'Proyek terjual', en: 'Projects sold' },
  'hero.stat3':   { id: 'Model AI aktif', en: 'Active AI model' },

  // about
  'about.kicker': { id: '01 · Tentang', en: '01 · About' },
  'about.title':  { id: 'Siapa di balik karya ini', en: 'Who\'s behind this work' },
  'about.p1':     { id: 'Nama saya <b>Arya Septian Anggara</b>. Sejak 2020 saya belajar bikin sendiri: mulai dari HTML, CSS, dan JavaScript native, lanjut Python untuk bot dan data, Lua untuk tools game, dan sekarang seluruh stack di balik sebuah model AI.',
                    en: 'My name is <b>Arya Septian Anggara</b>. Since 2020 I\'ve been teaching myself to build: native HTML, CSS and JavaScript first, then Python for bots and data, Lua for game tools, and now the whole stack behind an AI model.' },
  'about.p2':     { id: 'Saya belajar dengan cara shipping. Semua skill saya lahir dari proyek nyata yang dipakai orang nyata — dan saya suka pekerjaan yang tanggung jawabnya saya pegang dari awal sampai akhir.',
                    en: 'I learn by shipping. Every skill I have came from a real project that real people used — and I like work where I own the outcome end to end.' },
  'about.f.name': { id: 'Nama', en: 'Name' },
  'about.f.role': { id: 'Peran', en: 'Role' },
  'about.f.based': { id: 'Domisili', en: 'Based in' },
  'about.f.since': { id: 'Ngoding sejak', en: 'Coding since' },
  'about.f.status': { id: 'Status', en: 'Status' },
  'about.f.now':  { id: 'Sedang', en: 'Now' },
  'about.f.v.open': { id: 'Open for work', en: 'Open for work' },
  'about.f.v.kawi': { id: 'Melatih Kawi', en: 'Training Kawi' },

  // work
  'work.kicker':  { id: '02 · Proyek', en: '02 · Work' },
  'work.title':   { id: 'Proyek yang aktif', en: 'Active work' },
  'work.sub':     { id: 'Bukan showcase lama — ini yang sedang berjalan dan hasilnya bisa kamu cek langsung.',
                    en: 'Not an old showcase — these are live, and you can verify every result yourself.' },
  'work.kawi.desc': { id: 'LLM 100M parameter yang saya bangun dan latih sendiri dari nol — arsitektur, tokenizer, training loop. Bukan fine-tune model orang lain.',
                    en: 'A 100M-parameter LLM I\'m building and training from scratch — architecture, tokenizer, training loop. Not a fine-tune of someone else\'s model.' },
  'work.kawi.status': { id: 'Aktif · training', en: 'Active · training' },
  'work.kawi.cta': { id: 'Lihat perkembangan Kawi', en: 'See Kawi\'s progress' },
  'work.corpus.desc': { id: 'Corpus latihan untuk Kawi — dikumpulkan, dibersihkan, dan distrukturkan sendiri. 2.000 sampel SFT disetujui.',
                    en: 'Kawi\'s training corpus — collected, cleaned and structured by hand. 2,000 approved SFT samples.' },
  'work.site.desc': { id: 'Website ini — dibangun, didesain, dan di-deploy sendiri. Statis, ringan, tanpa framework berat.',
                    en: 'This site — designed, built and deployed solo. Static, lightweight, no heavy frameworks.' },
  'work.more.desc': { id: 'Eksperimen, kode bot, dan tools game lainnya — semua terbuka di GitHub.',
                    en: 'Experiments, bot code and other game tools — all public on GitHub.' },
  'work.view':    { id: 'Buka', en: 'View' },
  'work.case':    { id: 'Studi kasus', en: 'Case study' },

  // skills
  'skills.kicker': { id: '03 · Keahlian', en: '03 · Skills' },
  'skills.title': { id: 'Bisa apa? Ini buktinya.', en: 'What can I do? Here\'s the proof.' },
  'skills.sub':   { id: 'Tiap keahlian di bawah ini pernah dipakai di proyek nyata — bukan cuma nama di daftar.',
                    en: 'Every skill below has shipped in a real project — not just a name on a list.' },
  'skills.web.t': { id: 'Website', en: 'Websites' },
  'skills.web.d': { id: 'Butuh website yang cepat dan benar-benar selesai? Saya bangun statis dengan HTML/CSS/JS dan Astro — seperti website ini.',
                    en: 'Need a website that\'s fast and actually finished? I build static with HTML/CSS/JS and Astro — like this site.' },
  'skills.bot.t': { id: 'Bot &amp; Backend', en: 'Bots &amp; Backend' },
  'skills.bot.d': { id: 'Butuh bot yang tetap hidup? Bot musik Telegram saya jalan ~2 tahun dengan Python, MongoDB, PostgreSQL dan VPS.',
                    en: 'Need a bot that stays alive? My Telegram music bot ran ~2 years on Python, MongoDB, PostgreSQL and VPS.' },
  'skills.game.t': { id: 'Tools game', en: 'Game tools' },
  'skills.game.d': { id: 'Butuh UI/tools Roblox yang enak dipakai? Tools map saya pernah dijual — music UI, emote UI, settings, loading screen.',
                    en: 'Need Roblox UI/tools that feel right? My map tools sold — music UI, emote UI, settings, loading screens.' },
  'skills.ai.t':  { id: 'AI / LLM', en: 'AI / LLM' },
  'skills.ai.d':  { id: 'Mau paham cara model AI dibangun? Saya lagi njalani itu sendiri — dari corpus sampai training loop. Ikuti di halaman Kawi.',
                    en: 'Want to understand how AI models are actually built? I\'m living it — from corpus to training loop. Follow along on the Kawi page.' },

  // journey
  'journey.kicker': { id: '04 · Perjalanan', en: '04 · Journey' },
  'journey.title': { id: 'Enam tahun, otodidak', en: 'Six years, self-taught' },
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
  'journey.2026.b': { id: 'Awal 2026 saya putuskan: bangun model AI sendiri. Gagal berulang sepanjang tahun — sampai November 2026, Kawi akhirnya mulai ada.',
                    en: 'Early 2026 I set the goal: build my own AI model. Failed over and over across the year — until November 2026, when Kawi finally started to exist.' },

  // contact
  'contact.kicker': { id: '05 · Kontak', en: '05 · Contact' },
  'contact.title': { id: 'Punya proyek di kepala? <span class="grad">Ceritakan.</span>', en: 'Got a project in mind? <span class="grad">Tell me.</span>' },
  'contact.lead': { id: 'Terbuka untuk website, bot, tools game — atau cuma ngobrol soal AI. Balasan tercepat lewat Telegram.',
                    en: 'Open for websites, bots, game tools — or just talking shop about AI. Fastest replies on Telegram.' },
  'contact.note': { id: 'Bukan cuma nunggu di-hire — saya juga selalu terbuka buat bikin sesuatu bareng.',
                    en: 'Not just waiting to be hired — always up for building something together.' },

  // github card
  'gh.loading':   { id: 'Memuat aktivitas GitHub…', en: 'Loading GitHub activity…' },
  'gh.contribs':  { id: 'kontribusi dalam setahun terakhir', en: 'contributions in the last year' },
  'gh.last':      { id: 'Terakhir aktif', en: 'Last active' },
  'gh.unavailable': { id: 'Kalender kontribusi lagi gak tersedia.', en: 'Contribution calendar unavailable right now.' },
  'gh.acts.unavailable': { id: 'Aktivitas terakhir lagi gak tersedia.', en: 'Recent activity is unavailable right now.' },

  // kawi page
  'kawi.back':    { id: '← Kembali ke beranda', en: '← Back to home' },
  'kawi.kicker':  { id: 'Proyek aktif · AI', en: 'Active project · AI' },
  'kawi.h1':      { id: 'Kawi — model bahasa yang saya bangun <span class="grad">dari nol</span>.', en: 'Kawi — a language model built <span class="grad">from scratch</span>.' },
  'kawi.sub':     { id: 'Bukan fine-tune model orang lain. Arsitektur, tokenizer, corpus, dan training loop — semuanya saya bangun dan pahami sendiri, level demi level.',
                    en: 'Not a fine-tune of someone else\'s model. Architecture, tokenizer, corpus and training loop — I build and understand every layer myself.' },
  'kawi.snap.title': { id: 'Snapshot terbaru', en: 'Latest snapshot' },
  'kawi.snap.note': { id: 'Data diambil 10 Desember 2026 dari checkpoint publik.', en: 'Data pulled 10 December 2026 from the public checkpoint.' },
  'kawi.s.params': { id: 'Parameter', en: 'Parameters' },
  'kawi.s.step':  { id: 'Langkah training', en: 'Training steps' },
  'kawi.s.bpb':   { id: 'Loss (bpb)', en: 'Loss (bpb)' },
  'kawi.s.he':    { id: 'HumanEval', en: 'HumanEval' },
  'kawi.s.corpus': { id: 'Corpus', en: 'Corpus' },
  'kawi.s.sft':   { id: 'SFT disetujui', en: 'Approved SFT' },
  'kawi.s.v.he':  { id: '0.0 — jujur: belum lolos evaluasi kode', en: '0.0 — honestly: not passing code eval yet' },
  'kawi.s.v.corpus': { id: 'Campuran, dibuat sendiri', en: 'Mixed-language, hand-built' },
  'kawi.s.v.sft': { id: '2.000 sampel', en: '2,000 samples' },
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
  'kawi.t4.t':    { id: 'November 2026 — Kawi mulai ada', en: 'November 2026 — Kawi starts to exist' },
  'kawi.t4.b':    { id: 'Checkpoint kawi-100m-ckpt dipublikasikan terbuka di Hugging Face. Training berjalan bertahap.',
                    en: 'The kawi-100m-ckpt checkpoint went public on Hugging Face. Training runs step by step.' },
  'kawi.t5.t':    { id: 'Sekarang — 2.111 / 10.000 langkah', en: 'Now — 2,111 / 10,000 steps' },
  'kawi.t5.b':    { id: 'Pretraining masih berjalan. Loss turun ke 1.0159 bpb; HumanEval masih 0.0 dan saya tampilkan apa adanya — belum bisa nulis kode, dan itu bagian dari cerita.',
                    en: 'Pretraining is ongoing. Loss is down to 1.0159 bpb; HumanEval is still 0.0 and I show it as-is — it can\'t write code yet, and that\'s part of the story.' },
  'kawi.next.title': { id: 'Rencana selanjutnya', en: 'What\'s next' },
  'kawi.next.1':  { id: 'Selesaikan pretraining sampai 10.000 langkah.', en: 'Finish pretraining to 10,000 steps.' },
  'kawi.next.2':  { id: 'Evaluasi ulang — bpb, HumanEval, dan tes bahasa.', en: 'Re-evaluate — bpb, HumanEval and language tests.' },
  'kawi.next.3':  { id: 'SFT dengan 2.000 sampel corpus yang sudah disetujui.', en: 'SFT with the 2,000 approved corpus samples.' },
  'kawi.next.4':  { id: 'Publikasikan checkpoint baru + catatan prosesnya, terbuka.', en: 'Publish new checkpoints + open process notes.' },
  'kawi.links.title': { id: 'Cek sendiri', en: 'Verify it yourself' },
  'kawi.links.sub': { id: 'Semua checkpoint dan data terbuka — tidak ada yang disembunyikan.',
                    en: 'All checkpoints and data are public — nothing hidden.' },
  'kawi.link.model': { id: 'Lihat model di Hugging Face', en: 'View the model on Hugging Face' },
  'kawi.link.data':  { id: 'Lihat dataset kawi-corpus', en: 'View the kawi-corpus dataset' },
  'kawi.cta.title': { id: 'Mau ikuti perkembangannya?', en: 'Want to follow along?' },
  'kawi.cta.sub':  { id: 'Saya posting update saat ada langkah penting — atau ngobrol soalnya langsung sama saya.',
                    en: 'I post updates at every milestone — or just talk to me about it directly.' },

  // work filter chips
  'work.f.all':   { id: 'Semua', en: 'All' },
  'work.f.ai':    { id: 'AI / LLM', en: 'AI / LLM' },
  'work.f.web':   { id: 'Web', en: 'Web' },
  'work.f.other': { id: 'Lainnya', en: 'Others' },
  'work.badge.active': { id: 'Aktif', en: 'Active' },

  // footer & misc
  'footer.built': { id: 'Dibuat sendiri dengan Astro — tanpa framework berat.', en: 'Built by hand with Astro — no heavy frameworks.' },
  'palette.hint': { id: 'Cari cepat', en: 'Quick nav' },
};

const LS_KEY = 'lang';
let current: Lang = 'id';

export function getLang(): Lang {
  return current;
}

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
