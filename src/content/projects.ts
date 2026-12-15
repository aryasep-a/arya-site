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
    status: "TRAINING SNAPSHOT · 14 DEC 2026",
    summary: "Model bahasa bilingual Indonesia–Inggris yang dibangun dari nol.",
    facts: [
      { label: "Training steps", value: "8,406 / 10,000" },
      { label: "Progress", value: "84.06%" },
      { label: "Tokens", value: "~4.41B / 5.24B" },
      { label: "Validation loss", value: "2.3231" },
      { label: "Report", value: "14 Dec 2026" }
    ],
    en: {
      eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
      status: "TRAINING SNAPSHOT · 14 DEC 2026",
      summary: "A bilingual Indonesian–English language model built from scratch.",
      facts: [
        { label: "Training steps", value: "8,406 / 10,000" },
        { label: "Progress", value: "84.06%" },
        { label: "Tokens", value: "~4.41B / 5.24B" },
        { label: "Validation loss", value: "2.3231" },
        { label: "Report", value: "14 Dec 2026" }
      ],
      overview: "Kawi is a from-scratch bilingual decoder-only language-model experiment implemented in PyTorch. The latest public progress record is a dated training snapshot; the 100M experiment is not confirmed complete or publicly released.",
      details: [
        "Llama-style decoder-only architecture using RMSNorm, RoPE, SwiGLU and grouped-query attention.",
        "Own byte-level BPE tokenizer with a 32,000-token vocabulary.",
        "The public Kawi-20M checkpoint is a baseline, not an Instruct model.",
        "kawi-tiny has 2,146,624 parameters and is only a pipeline-validation checkpoint."
      ]
    },
    overview: "Kawi adalah eksperimen model bahasa bilingual Indonesia–Inggris berbasis decoder-only yang dibangun dari nol menggunakan PyTorch. Angka progres di halaman ini adalah snapshot laporan, bukan telemetry live. Eksperimen 100M belum terverifikasi selesai atau dirilis ke publik.",
    details: [
      "Arsitektur decoder-only bergaya Llama dengan RMSNorm, RoPE, SwiGLU, dan grouped-query attention.",
      "Tokenizer byte-level BPE buatan sendiri dengan vocabulary 32.000 token.",
      "Checkpoint publik Kawi-20M adalah baseline, bukan model Instruct.",
      "kawi-tiny memiliki 2.146.624 parameter dan hanya berfungsi sebagai checkpoint validasi pipeline."
    ],
    stack: ["Python", "PyTorch", "Transformer", "BPE Tokenizer", "Pretraining", "Model Evaluation", "ONNX"],
    links: [
      { label: "Source repository", href: "https://github.com/aryasep-a/Kawi" },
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
      { label: "Tokens", value: "11,729,405,914" },
      { label: "Documents", value: "12,090,720" },
      { label: "Raw text", value: "44.45 GB" },
      { label: "Primary parts", value: "12" },
      { label: "Checked", value: "15 Dec 2026" }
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
      { label: "Language", value: "TypeScript" },
      { label: "UI", value: "React + Tailwind CSS" },
      { label: "Hosting", value: "Vercel" }
    ],
    en: {
      eyebrow: "PERSONAL WEBSITE",
      status: "ACTIVE DEVELOPMENT",
      summary: "A personal website to document selected work and provide direct contact paths.",
      facts: [
        { label: "Framework", value: "Next.js App Router" },
        { label: "Language", value: "TypeScript" },
        { label: "UI", value: "React + Tailwind CSS" },
        { label: "Hosting", value: "Vercel" }
      ],
      overview: "This portfolio is built with Next.js App Router and statically generated project pages. Motion is isolated to small client components; project content and metadata remain server-rendered.",
      details: [
        "Separate case-study routes for Kawi, kawi-corpus and this website.",
        "CSS-driven reveal and 3D object animation with reduced-motion support.",
        "Clipboard-based email contact and responsive macOS/iOS-inspired navigation."
      ]
    },
    overview: "Portfolio ini dibangun menggunakan Next.js App Router dengan halaman detail project yang di-generate secara statis. Motion dibatasi pada komponen client kecil; konten dan metadata project tetap dirender di server.",
    details: [
      "Halaman detail terpisah untuk Kawi, kawi-corpus, dan website ini.",
      "Animasi reveal dan objek 3D berbasis CSS dengan dukungan reduced-motion.",
      "Kontak email via clipboard serta navigasi responsif terinspirasi macOS/iOS."
    ],
    stack: ["Next.js App Router", "React", "TypeScript", "CSS Design System", "CSS Scroll Animations", "Playwright", "Vercel"],
    links: [
      { label: "GitHub repository", href: "https://github.com/aryasep-a/arya-site" },
      { label: "Live website", href: "https://aryaseptian.my.id" }
    ]
  }
];
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
