export type DiagramKind = "llm" | "dataset" | "website";

export type Project = {
  id: string;
  index: string;
  name: string;
  path: string;
  category: string;
  status: string;
  statusTone: "live" | "build";
  summary: string;
  role: string;
  problem: string;
  decision: string;
  stack: string[];
  diagram: DiagramKind;
  link: { label: string; href: string };
  extraLinks?: { label: string; href: string }[];
  evidenceNote: string;
};

export const projects: Project[] = [
  {
    id: "kawi",
    index: "01",
    name: "Kawi",
    path: "~/research/kawi",
    category: "BILINGUAL LANGUAGE MODEL / FROM SCRATCH",
    status: "PRETRAINING / LAST REPORT 14 DEC 2026",
    statusTone: "build",
    summary: "Model bahasa bilingual Indonesia–Inggris yang dibangun dari nol. Eksperimen Kawi-100M masih berjalan; artefak publik yang bisa diperiksa saat ini mencakup baseline Kawi-20M dan checkpoint validasi pipeline kawi-tiny.",
    role: "Mengembangkan fondasi dan pipeline model: arsitektur, tokenizer, pemrosesan data, training loop, evaluasi, serta ekspor model.",
    problem: "Membangun model bahasa dari fondasi sendiri tanpa memakai bobot pretrained atau distilasi dari model lain, dengan sumber daya komputasi yang terbatas.",
    decision: "Memisahkan kode model, corpus, dan artefak publik. Resep 100M dikunci setelah ablation: tech 25%, FIM 0.5, sequence 1024, tanpa annealing. Kawi-20M adalah baseline publik, bukan model Instruct; kawi-tiny tetap diberi label checkpoint validasi pipeline 2.15M parameter, bukan model siap pakai atau checkpoint 100M.",
    stack: ["Python", "PyTorch", "Decoder-only Transformer", "RMSNorm", "RoPE", "SwiGLU", "GQA", "BPE Tokenizer", "Pretraining", "Model Evaluation", "ONNX", "GitHub Actions", "Hugging Face"],
    diagram: "llm",
    link: { label: "Source repository", href: "https://github.com/aryasep-a/Kawi" },
    extraLinks: [
      { label: "Kawi-20M · public baseline model", href: "https://huggingface.co/KawiLM/kawi-20m-ckpt-a0" },
      { label: "kawi-tiny · pipeline validation", href: "https://huggingface.co/KawiLM/kawi-tiny" },
      { label: "kawi-corpus · training data", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" }
    ],
    evidenceNote: "Laporan terakhir di README dan release runbook (14 Desember 2026): 8.406/10.000 langkah (84,06%), sekitar 4,41B/5,24B token, validation loss 2,3231. Sesi berhenti normal karena batas waktu setelah kuota GPU mingguan Kaggle habis; ini snapshot laporan, bukan telemetry live. Kawi-20M (21,7M parameter) adalah baseline publik tanpa SFT; kawi-tiny (2,15M) hanya validasi pipeline. Training 100M belum selesai atau dirilis, dan finalisasi SFT belum terverifikasi."
  },
  {
    id: "kawi-corpus",
    index: "02",
    name: "kawi-corpus",
    path: "~/datasets/kawi-corpus",
    category: "PRETRAINING DATASET / PUBLIC HUGGING FACE",
    status: "PUBLIC DATASET",
    statusTone: "live",
    summary: "Corpus pretraining bilingual untuk Kawi. Dataset card mencatat 11.729.405.914 token train + validation dalam 12 bagian utama, 12.090.720 dokumen, dan 44,45 GB teks mentah.",
    role: "Membangun pipeline pengolahan data dari sumber upstream hingga menjadi shard token yang siap dipakai untuk eksperimen pretraining.",
    problem: "Menggabungkan sumber teks, kode, dan diskusi teknis yang berbeda format sambil menjaga kualitas data, pemisahan train/validation, serta jejak atribusi sumber.",
    decision: "Mempublikasikan corpus sebagai dataset terpisah di Hugging Face. Pipeline mencakup filtering, cleaning, deduplikasi, decontamination, FIM untuk kode, tokenisasi, dan sharding. Dua part FIM-0 untuk ablation diberi batas yang jelas dan tidak dihitung sebagai mix utama 100M.",
    stack: ["Python", "Data Processing", "Dataset Curation", "Deduplication", "Decontamination", "BPE Tokenization", "Hugging Face Datasets", "uint16 Shards"],
    diagram: "dataset",
    link: { label: "Open dataset on Hugging Face", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
    evidenceNote: "Angka berasal dari dataset card Hugging Face yang diperiksa 15 Desember 2026. Dataset menggunakan ODC-By 1.0 sebagai lisensi kompilasi; beberapa sumber upstream memiliki syarat atribusi/share-alike atau gated tersendiri."
  },
  {
    id: "portfolio",
    index: "03",
    name: "Arya Portfolio",
    path: "~/work/arya-site",
    category: "PERSONAL WEBSITE / NEXT.JS",
    status: "REBUILD IN PROGRESS",
    statusTone: "build",
    summary: "Website personal untuk memperlihatkan tiga karya aktif, menjelaskan cara kerja, dan membuka jalur kontak untuk calon klien website maupun developer/rekruter.",
    role: "Product direction, UI design, frontend engineering, content architecture, SEO, accessibility, testing, dan deployment.",
    problem: "Menyajikan karya teknis yang berbeda dalam satu situs yang jelas, ringan, mudah diperiksa, dan tidak mengandalkan klaim atau metrik yang tidak bisa dibuktikan.",
    decision: "Membangun ulang sebagai portfolio statis dengan Next.js App Router, TypeScript, dan Tailwind CSS. Konten dipisahkan dari komponen, detail teknis dapat dibuka saat dibutuhkan, serta Vercel menjadi satu-satunya target deployment.",
    stack: ["Next.js App Router", "React", "TypeScript", "Tailwind CSS", "Playwright", "SEO", "Vercel"],
    diagram: "website",
    link: { label: "Source repository", href: "https://github.com/aryasep-a/arya-site" },
    evidenceNote: "Branch rebuild sedang dikerjakan. Link repository terverifikasi; desain baru belum diklaim production-deployed sebelum ada bukti deployment Vercel production."
  }
];
