export type DiagramKind = "workspace" | "telegram" | "llm" | "chat" | "landing";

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
  evidenceNote?: string;
};

export const projects: Project[] = [
  {
    id: "nexora",
    index: "01",
    name: "NEXORA AI",
    path: "~/projects/nexora-ai",
    category: "PERSONAL AI WORKSPACE",
    status: "LIVE · info dari pemilik",
    statusTone: "live",
    summary: "Workspace AI personal yang menggabungkan beberapa provider model dalam satu aplikasi.",
    role: "Perancangan dan pengembangan aplikasi, integrasi provider AI, serta pengelolaan deployment.",
    problem: "Membuat satu ruang kerja untuk berinteraksi dengan model AI tanpa berpindah-pindah layanan.",
    decision: "Next.js dan TypeScript untuk aplikasi web; Gemini dan Groq sebagai provider model; Docker dan Nginx untuk menjalankan aplikasi di VPS.",
    stack: ["Next.js", "TypeScript", "Gemini", "Groq", "Docker", "Nginx", "Linux VPS"],
    diagram: "workspace",
    link: { label: "Buka aplikasi", href: "https://ai.aryaseptian.my.id" },
    evidenceNote: "URL dan status live mengikuti informasi pemilik. Repository sumber belum terverifikasi dari akses GitHub saat rebuild.",
  },
  {
    id: "velonubot",
    index: "02",
    name: "VelonUbot",
    path: "~/projects/velonubot",
    category: "MULTI-TENANT TELEGRAM SAAS",
    status: "IN DEVELOPMENT",
    statusTone: "build",
    summary: "Platform userbot Telegram multi-tenant yang sedang dikembangkan.",
    role: "Pengembangan platform dan pengelolaan sistem bot.",
    problem: "Menyediakan fondasi layanan userbot Telegram untuk lebih dari satu tenant dalam satu platform.",
    decision: "Berangkat dari HazelUB dan Kurigram, dengan MongoDB sebagai penyimpanan serta deployment pada VPS Oracle ARM64. Detail isolasi tenant perlu didokumentasikan lebih lanjut.",
    stack: ["HazelUB", "Kurigram", "MongoDB", "Oracle ARM64 VPS"],
    diagram: "telegram",
    evidenceNote: "Status pengembangan mengikuti informasi pemilik. Tidak ada tautan repository publik yang berhasil diverifikasi.",
  },
  {
    id: "lauca",
    index: "03",
    name: "Lauca",
    path: "~/research/lauca",
    category: "LLM RESEARCH",
    status: "IN PROGRESS",
    statusTone: "concept",
    summary: "Model AI berbasis LLM yang sedang saya rancang.",
    role: "Riset dan perancangan model.",
    problem: "Mengeksplorasi rancangan model bahasa sebagai proyek riset mandiri.",
    decision: "Masih pada tahap perancangan. Detail arsitektur, data, training dan evaluasi belum dipublikasikan, jadi belum saya klaim sebagai implementasi selesai.",
    stack: ["LLM", "Riset model", "Eksperimen"],
    diagram: "llm",
    evidenceNote: "Diagram menunjukkan alur riset konseptual, bukan arsitektur produksi yang sudah tervalidasi.",
  },
  {
    id: "website-ai",
    index: "04",
    name: "website-ai",
    path: "~/projects/website-ai",
    category: "AI COMPANION CHAT",
    status: "STATUS PERLU DIKONFIRMASI",
    statusTone: "build",
    summary: "Website chat AI teman curhat dengan memori percakapan dan respons streaming.",
    role: "Pengembangan website dan integrasi Gemini API.",
    problem: "Membuat pengalaman chat yang dapat menjaga konteks percakapan dan menampilkan jawaban secara bertahap.",
    decision: "Gemini API untuk generasi respons; memori dan streaming menjadi dua fitur utama yang disebutkan dalam brief. Implementasi penyimpanan memori perlu diverifikasi dari source.",
    stack: ["Gemini API", "Chat UI", "Memory", "Streaming"],
    diagram: "chat",
    evidenceNote: "Repository aryasep-a/website-ai mengembalikan 404 pada konektor GitHub. Status dan detail implementasi belum diverifikasi.",
  },
  {
    id: "sambal-nusa",
    index: "05",
    name: "Sambal Nusa",
    path: "~/concepts/sambal-nusa",
    category: "UMKM LANDING PAGE · CONTOH",
    status: "CONCEPT / FICTIONAL SAMPLE",
    statusTone: "concept",
    summary: "Contoh landing page untuk bisnis makanan lokal, sebagai demonstrasi jasa pembuatan website.",
    role: "Konsep desain dan implementasi landing page.",
    problem: "Menyajikan produk, informasi usaha dan jalur pemesanan dengan struktur yang mudah dipahami.",
    decision: "Menggunakan satu halaman yang fokus pada menu, cerita produk dan ajakan bertindak. Ini konsep fiktif, bukan proyek klien.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    diagram: "landing",
    evidenceNote: "Nama bisnis dan konten adalah contoh fiktif. Belum ada tautan live atau foto produk asli.",
  },
];

export const kawiLink = {
  name: "Kawi",
  description: "Proyek model bahasa yang pernah saya dokumentasikan. Lihat artefak publik di Hugging Face.",
  href: "https://huggingface.co/KawiLM/kawi-tiny",
  label: "Model tiny di Hugging Face",
};

export const labEntries = [
  { name: "Font tool", detail: "Tool satu-file untuk mengubah / mengolah font.", status: "EXPERIMENT" },
  { name: "QR maker", detail: "Pembuat QR dalam satu halaman HTML.", status: "UTILITY" },
  { name: "Single-file HTML tools", detail: "Eksperimen utilitas kecil yang bisa dibuka langsung di browser.", status: "LAB LOG" },
];
