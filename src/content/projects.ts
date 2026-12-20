export type ProjectFact = { label: string; value: string };
export type ProjectLink = { label: string; href: string };
export type Project = {
  slug: "kawi" | "kawi-corpus" | "portfolio";
  name: string;
  eyebrow: string;
  status: string;
  summary: string;
  facts: ProjectFact[];
  en: { eyebrow: string; status: string; summary: string; facts: ProjectFact[]; overview: string; details: string[] };
  overview: string;
  details: string[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "kawi",
    name: "Kawi",
    eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
    status: "v1.0.0-INSTRUCT DIRILIS · 20 DEC 2026",
    summary: "Model bahasa bilingual Indonesia–Inggris yang dibangun dari nol.",
    facts: [
      { label: "Langkah pretraining", value: "10,000 / 10,000" },
      { label: "Token pretraining", value: "5.24B" },
      { label: "SFT v1.0.0", value: "28.598 pasangan, 4 iterasi" },
      { label: "bpb base / instruct", value: "0.8909 / 0.8564" },
      { label: "Rilis", value: "Base 19 Dec · Instruct 20 Dec 2026" }
    ],
    en: {
      eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
      status: "v1.0.0-INSTRUCT RELEASED · 20 DEC 2026",
      summary: "A bilingual Indonesian–English language model built from scratch.",
      facts: [
        { label: "Pretraining steps", value: "10,000 / 10,000" },
        { label: "Pretraining tokens", value: "5.24B" },
        { label: "SFT v1.0.0", value: "28.598 pairs, 4 iterations" },
        { label: "bpb base / instruct", value: "0.8909 / 0.8564" },
        { label: "Release", value: "Base 19 Dec · Instruct 20 Dec 2026" }
      ],
      overview: "Kawi is a from-scratch bilingual decoder-only language model implemented in PyTorch. Base weights published as KawiLM/kawi-100m v0.5.0; the instruction-tuned Instruct v1.0.0 followed on 20 December 2026 (KawiLM/kawi-100m-instruct) — released honestly as experimental: instruction-following stays weak (indonesian_rate 0.36 on the golden set after 4 SFT iterations, a 100M capacity limit documented openly on the model card).",
      details: [
        "Llama-style decoder-only architecture using RMSNorm, RoPE, SwiGLU and grouped-query attention.",
        "Own byte-level BPE tokenizer with a 32,000-token vocabulary.",
        "Base release v0.5.0: 10,000 steps / 5.24B tokens, validation loss 2.3052, bpb 0.8909.",
        "Instruct v1.0.0: SFT on 28.598 public pairs across 4 iterations (indonesian_rate plateau 0.28→0.36) — repetition penalty 1.3, bpb improved 0.8909→0.8564; limitations documented, gate relaxed honestly.",
        "Per-source bpb: code 0.598 · py 0.624 · git 0.757 · tech 1.016 · id 1.020 · en 1.129."
      ]
    },
    overview: "Kawi adalah model bahasa bilingual Indonesia–Inggris berbasis decoder-only yang dibangun dari nol menggunakan PyTorch. Bobot base dirilis sebagai KawiLM/kawi-100m v0.5.0; versi tuning instruksi Instruct v1.0.0 menyusul 20 Desember 2026 (KawiLM/kawi-100m-instruct) — dirilis apa adanya sebagai eksperimental: instruction-following masih lemah (indonesian_rate 0.36 pada golden set setelah 4 iterasi SFT, batas kapasitas 100M yang didokumentasikan terbuka di model card).",
    details: [
      "Arsitektur decoder-only bergaya Llama dengan RMSNorm, RoPE, SwiGLU, dan grouped-query attention.",
      "Tokenizer byte-level BPE buatan sendiri dengan vocabulary 32.000 token.",
      "Rilis base v0.5.0: 10.000 langkah / 5,24B token, validation loss 2.3052, bpb 0.8909.",
      "Instruct v1.0.0: SFT 28.598 pasangan publik dalam 4 iterasi (indonesian_rate plateau 0,28→0,36) — repetition penalty 1,3, bpb membaik 0,8909→0,8564; keterbatasan didokumentasikan, gerbang dilonggar secara jujur.",
      "bpb per sumber: code 0,598 · py 0,624 · git 0,757 · tech 1,016 · id 1,020 · en 1,129."
    ],
    stack: ["Python", "PyTorch", "Transformer", "BPE Tokenizer", "Pretraining", "SFT", "Model Evaluation", "ONNX"],
    links: [
      { label: "Source repository", href: "https://github.com/aryasep-a/Kawi" },
      { label: "Live demo (in-browser)", href: "/kawi-demo" },
      { label: "Kawi-100M Instruct v1.0.0", href: "https://huggingface.co/KawiLM/kawi-100m-instruct" },
      { label: "Kawi-100M v0.5.0 (base)", href: "https://huggingface.co/KawiLM/kawi-100m" },
      { label: "Kawi-20M baseline", href: "https://huggingface.co/KawiLM/kawi-20m-ckpt-a0" },
      { label: "kawi-tiny validation", href: "https://huggingface.co/KawiLM/kawi-tiny" }
    ]
  },
  {
    slug: "kawi-corpus",
    name: "kawi-corpus",
    eyebrow: "PRETRAINING DATASET",
    status: "PUBLIC DATASET",
    summary: "Dataset pretraining bilingual yang dipublikasikan di Hugging Face.",
    facts: [
      { label: "Token", value: "11,729,405,914" },
      { label: "Dokumen", value: "12,090,720" },
      { label: "Teks mentah", value: "44.45 GB" },
      { label: "Bagian utama", value: "12" },
      { label: "Dicek", value: "15 Dec 2026" }
    ],
    en: {
      eyebrow: "PRETRAINING DATASET",
      status: "PUBLIC DATASET",
      summary: "A bilingual pretraining dataset published on Hugging Face.",
      facts: [
        { label: "Tokens", value: "11,729,405,914" },
        { label: "Documents", value: "12,090,720" },
        { label: "Raw text", value: "44.45 GB" },
        { label: "Primary parts", value: "12" },
        { label: "Checked", value: "15 Dec 2026" }
      ],
      overview: "kawi-corpus is the public training corpus used to support Kawi experiments. Figures are taken from the dataset card and describe the combined train and validation set.",
      details: [
        "Pipeline: upstream sources → filtering and cleaning → deduplication → decontamination → FIM transformation → tokenization → sharding.",
        "Published as uint16 token shards with tokenizer assets.",
        "Compilation license is ODC-By 1.0; some upstream sources carry additional attribution, share-alike or gated terms."
      ]
    },
    overview: "kawi-corpus adalah corpus training publik yang mendukung eksperimen Kawi. Angka di atas berasal dari dataset card dan mencakup gabungan train serta validation.",
    details: [
      "Pipeline: sumber upstream → filtering dan cleaning → deduplikasi → decontamination → transformasi FIM → tokenisasi → sharding.",
      "Dipublikasikan sebagai token shard uint16 beserta aset tokenizer.",
      "Lisensi kompilasi ODC-By 1.0; sebagian sumber upstream memiliki ketentuan atribusi, share-alike, atau gated tambahan."
    ],
    stack: ["Python", "Hugging Face Datasets", "Data Processing", "Deduplication", "Decontamination", "BPE", "uint16 Shards"],
    links: [
      { label: "Open dataset on Hugging Face", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
      { label: "Kawi source repository", href: "https://github.com/aryasep-a/Kawi" }
    ]
  },
  {
    slug: "portfolio",
    name: "Arya Portfolio",
    eyebrow: "PERSONAL WEBSITE",
    status: "ACTIVE DEVELOPMENT",
    summary: "Website personal untuk mendokumentasikan karya dan membuka jalur kontak.",
    facts: [
      { label: "Framework", value: "Next.js App Router" },
      { label: "Bahasa", value: "TypeScript" },
      { label: "UI", value: "React + CSS" },
      { label: "Hosting", value: "Vercel" }
    ],
    en: {
      eyebrow: "PERSONAL WEBSITE",
      status: "ACTIVE DEVELOPMENT",
      summary: "A personal website to document selected work and provide direct contact paths.",
      facts: [
        { label: "Framework", value: "Next.js App Router" },
        { label: "Language", value: "TypeScript" },
        { label: "UI", value: "React + CSS" },
        { label: "Hosting", value: "Vercel" }
      ],
      overview: "This portfolio uses Next.js App Router and statically generated project pages. Styling is a hand-rolled CSS design system — near-black dark mode, hairline borders, one accent, mono metadata labels — with subtle entrance motion that respects reduced-motion preferences. Project content and metadata stay server-rendered.",
      details: [
        "Separate case-study routes for Kawi, kawi-corpus and this website.",
        "Custom CSS design system (no UI framework): type-first hierarchy, hairline dividers, automatic light/dark theming.",
        "Mobile-first layout with a floating dock nav on small screens; clipboard-based email contact."
      ]
    },
    overview: "Portfolio ini menggunakan Next.js App Router dengan halaman detail project yang di-generate secara statis. Gaya visual memakai design system CSS buatan sendiri — dark mode nyaris hitam pekat, border hairline, satu aksen, label metadata monospace — dengan motion masuk yang halus dan menghormati preferensi reduced-motion. Konten dan metadata project tetap dirender di server.",
    details: [
      "Halaman detail terpisah untuk Kawi, kawi-corpus, dan website ini.",
      "Design system CSS custom (tanpa UI framework): hierarki berbasis tipografi, pembatas hairline, tema terang/gelap otomatis.",
      "Layout mobile-first dengan dock navigasi melayang di layar kecil; kontak email via clipboard."
    ],
    stack: ["Next.js App Router", "React", "TypeScript", "CSS Design System", "Playwright", "Vercel"],
    links: [
      { label: "GitHub repository", href: "https://github.com/aryasep-a/arya-site" },
      { label: "Live website", href: "https://aryaseptian.my.id" }
    ]
  }
];
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
