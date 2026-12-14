export type DiagramKind = "llm" | "dataset" | "telegram" | "game" | "website";

export type Project = {
  id: string;
  index: string;
  name: string;
  path: string;
  category: string;
  status: string;
  statusTone: "live" | "build" | "concept";
  summary: string;
  role: string;
  problem: string;
  decision: string;
  stack: string[];
  diagram: DiagramKind;
  link?: { label: string; href: string };
  extraLinks?: { label: string; href: string }[];
  evidenceNote?: string;
};

export const projects: Project[] = [
  {
    id: "kawi",
    index: "01",
    name: "Kawi",
    path: "~/research/kawi",
    category: "LANGUAGE MODEL / FROM SCRATCH",
    status: "PUBLIC ARTIFACTS",
    statusTone: "live",
    summary: "Eksperimen model bahasa bilingual Indonesia–Inggris yang dibangun dari nol, bukan fine-tune model milik pihak lain.",
    role: "Riset dan pengembangan model: memahami arsitektur, tokenizer, corpus, dan proses training.",
    problem: "Membangun pemahaman dan pipeline model bahasa dari fondasi, sambil mendokumentasikan kegagalan dan perkembangan secara terbuka.",
    decision: "Memisahkan model, corpus, dan catatan eksperimen agar artefak publik dapat diperiksa. Snapshot training lama tidak ditampilkan sebagai status terkini.",
    stack: ["LLM", "Python", "PyTorch", "GitHub Actions", "Tokenizer", "Pretraining", "Hugging Face"],
    diagram: "llm",
    link: { label: "Repositori Kawi", href: "https://github.com/aryasep-a/Kawi" },
    extraLinks: [
      { label: "Model di Hugging Face", href: "https://huggingface.co/KawiLM/kawi-tiny" },
      { label: "Dataset Kawi", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
    ],
    evidenceNote: "Tautan repositori, model, dan dataset berasal dari halaman Kawi pada versi portfolio sebelumnya. Angka training historis sengaja tidak dipasang sebagai status live.",
  },
  {
    id: "kawi-corpus",
    index: "02",
    name: "kawi-corpus",
    path: "~/datasets/kawi-corpus",
    category: "DATASET / MODEL ARTIFACT",
    status: "PUBLIC DATASET",
    statusTone: "live",
    summary: "Dataset yang disiapkan sebagai fondasi data untuk eksperimen Kawi.",
    role: "Pengumpulan, pemrosesan, dan pendokumentasian corpus untuk eksperimen model.",
    problem: "Menyediakan sumber data yang terpisah dan dapat diperiksa, bukan mencampur data dengan kode model.",
    decision: "Mempublikasikan corpus sebagai artefak dataset tersendiri di Hugging Face.",
    stack: ["Dataset curation", "Data processing", "Hugging Face"],
    diagram: "dataset",
    link: { label: "Buka dataset", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
    evidenceNote: "Deskripsi mengikuti dokumentasi proyek lama. Statistik dataset lama tidak ditampilkan sebagai angka terkini.",
  },
  {
    id: "telegram-music-bot",
    index: "03",
    name: "Telegram Music Bot",
    path: "~/projects/telegram-music-bot",
    category: "BOT / BACKEND",
    status: "PAST PROJECT",
    statusTone: "concept",
    summary: "Bot musik Telegram yang pernah dibangun dan dikelola sekitar dua tahun, termasuk pekerjaan bot custom.",
    role: "Pengembangan bot, backend, database, dan pengelolaan layanan di VPS.",
    problem: "Menjaga bot Telegram tetap berjalan dan mengelola kebutuhan fitur serta data pengguna.",
    decision: "Menggunakan Python, MongoDB, PostgreSQL, dan VPS sesuai catatan pengalaman pada portfolio lama.",
    stack: ["Python", "Pyrogram", "Telethon", "Telegram", "MongoDB", "PostgreSQL", "Linux VPS"],
    diagram: "telegram",
    evidenceNote: "Proyek dan rentang pengalaman disebutkan pada deskripsi keahlian versi lama. Tidak ada tautan publik yang terverifikasi.",
  },
  {
    id: "roblox-tools",
    index: "04",
    name: "Roblox Map Tools",
    path: "~/projects/roblox-tools",
    category: "GAME TOOLS / LUA",
    status: "PAST PROJECT",
    statusTone: "concept",
    summary: "Kumpulan UI dan tools untuk map Roblox, termasuk music UI, emote UI, settings, home, dan loading screen.",
    role: "Pembuatan UI dan tools yang digunakan di dalam pengalaman Roblox.",
    problem: "Menyediakan komponen antarmuka dan utilitas yang praktis untuk map Roblox.",
    decision: "Membangun tools dengan Lua dan memisahkannya menjadi beberapa bagian UI sesuai fungsi.",
    stack: ["Roblox", "Lua", "UI Design"],
    diagram: "game",
    evidenceNote: "Jenis tools dan riwayat penjualan disebutkan pada portfolio lama. Tidak ada tautan publik yang terverifikasi.",
  },
  {
    id: "portfolio",
    index: "05",
    name: "Portfolio Website",
    path: "~/arya-site",
    category: "WEB / PERSONAL SITE",
    status: "CURRENT REBUILD",
    statusTone: "build",
    summary: "Website personal untuk memperkenalkan pekerjaan, catatan proyek, kemampuan, dan kanal kontak.",
    role: "Desain, pengembangan frontend, konten, SEO, dan deployment.",
    problem: "Menyatukan identitas dan karya dalam satu situs yang mudah diperiksa dan dihubungi.",
    decision: "Membangun ulang dengan Next.js, TypeScript, dan deployment preview melalui Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    diagram: "website",
    link: { label: "Source portfolio", href: "https://github.com/aryasep-a/arya-site" },
    evidenceNote: "Portfolio ini sendiri adalah proyek yang sedang dikerjakan. Domain production tidak diubah selama rebuild.",
  },
];

export const labEntries = [
  { name: "Font converter", detail: "Eksperimen tool HTML satu-file untuk konversi / pengolahan font.", status: "EXPERIMENT" },
  { name: "QR maker", detail: "Utilitas pembuat QR sederhana dalam satu halaman HTML.", status: "UTILITY" },
  { name: "Single-file HTML tools", detail: "Kumpulan eksperimen utilitas kecil yang dapat dibuka langsung di browser.", status: "LAB LOG" },
];
