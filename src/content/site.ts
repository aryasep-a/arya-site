export const site = {
  name: "Arya Septian Anggara",
  shortName: "Arya",
  location: "Kota Tangerang, Indonesia",
  email: "aryasep.anggara@gmail.com",
  telegram: "https://t.me/aryaseptian",
  github: "https://github.com/aryasep-a",
  instagram: "https://instagram.com/aryasptn.a",
  discord: "https://discord.com/users/1577937702148513914",
  availability: "Terbuka untuk pertanyaan proyek website",
  domain: "https://aryaseptian.my.id",
} as const;

export const socialLinks = [
  { name: "Telegram", handle: "@aryaseptian", href: site.telegram },
  { name: "GitHub", handle: "aryasep-a", href: site.github },
  { name: "Instagram", handle: "@aryasptn.a", href: site.instagram },
  { name: "Discord", handle: "Profile", href: site.discord },
] as const;

export const navigation = [
  { id: "work", label: "Karya" },
  { id: "stack", label: "Stack & cara kerja" },
  { id: "services", label: "Jasa" },
  { id: "about", label: "Tentang" },
  { id: "contact", label: "Kontak" },
] as const;

export const skills = [
  { group: "WEB ENGINEERING", items: ["Responsive interface development", "Component-based frontend architecture", "Semantic HTML & accessible interaction", "SEO and metadata implementation", "Cross-viewport browser testing"] },
  { group: "BACKEND & AUTOMATION", items: ["Python scripting", "API integration", "Database integration (historical projects)", "Linux service operation (historical projects)"] },
  { group: "LANGUAGE-MODEL ENGINEERING", items: ["Decoder-only Transformer implementation", "BPE tokenizer design", "Pretraining pipeline orchestration", "Dataset curation and deduplication", "Model evaluation and checkpoint validation", "ONNX model export"] },
  { group: "ENGINEERING PRACTICE", items: ["System decomposition", "Prompt engineering", "AI coding-agent orchestration", "Git-based development", "Automated testing", "Technical documentation"] },
] as const;

export const toolchain = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Python", "PyTorch", "Hugging Face", "ONNX", "Playwright", "Git", "Vercel"] as const;

export const servicePackages = [
  { no: "01", name: "Landing page", detail: "Halaman promosi satu tujuan, informasi inti, dan CTA yang jelas." },
  { no: "02", name: "Profil bisnis", detail: "Identitas usaha, layanan, cerita, informasi operasional, dan kontak." },
  { no: "03", name: "Katalog produk", detail: "Daftar produk, kategori, detail singkat, dan jalur tanya/pesan." },
] as const;

export const serviceProcess = [
  { no: "01", title: "Pahami kebutuhan", detail: "Kita rapikan tujuan, halaman, konten, dan fitur yang memang dibutuhkan." },
  { no: "02", title: "Rancang & bangun", detail: "Saya susun struktur, tampilan, lalu implementasi website yang responsif." },
  { no: "03", title: "Uji & serahkan", detail: "Cek tampilan di perangkat, rapikan detail, lalu siapkan deployment." },
] as const;
