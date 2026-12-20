export type ProjectFact = { label: string; value: string };
export type ProjectLink = { label: string; href: string };
export type ProjectCase = { problem: string; approach: string[]; results: ProjectFact[]; lessons: string[] };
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
  caseStudy: ProjectCase;
  caseStudyEn: ProjectCase;
};

export const projects: Project[] = [
  {
    slug: "kawi",
    name: "Kawi",
    eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
    status: "v1.0.0-INSTRUCT DIRILIS · 20 DES 2026",
    summary: "Model bahasa bilingual Indonesia–Inggris yang dibangun dari nol.",
    facts: [
      { label: "Langkah pretraining", value: "10.000 / 10.000" },
      { label: "Token pretraining", value: "5.24B" },
      { label: "SFT v1.0.0", value: "28.598 pasangan, 4 iterasi" },
      { label: "bpb base / instruct", value: "0.8909 / 0.8564" },
      { label: "Rilis", value: "Base 19 Des · Instruct 20 Des 2026" }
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
      { label: "Kawi-tiny validation", href: "https://huggingface.co/KawiLM/kawi-tiny" }
    ],
    caseStudy: {
      problem: "Model bahasa publik untuk bahasa Indonesia hampir semuanya turunan model asing yang di-finetune: bobot awalnya tidak pernah terlatih pada teks Indonesia, datanya tidak terbuka, dan prosesnya tidak bisa direproduksi. Saya ingin membuktikan bahwa LLM kecil bisa dibangun dari nol — corpus, tokenizer, training, evaluasi — dan dipublikasikan seluruhnya secara terbuka dan bisa diaudit.",
      approach: [
        "Membangun pipeline corpus Nolra (5,24B token) yang berjalan sepenuhnya di Kaggle CPU — filtering, deduplikasi, decontamination, FIM, tokenisasi, sharding — lalu mempublikasikannya sebagai dataset terpisah.",
        "Menulis tokenizer byte-level BPE sendiri dengan vocabulary 32.000 token, bukan memakai tokenizer model lain.",
        "Melatih model decoder-only 100M bergaya Llama (RMSNorm, RoPE, SwiGLU, GQA) selama 10.000 langkah di atas 5,24B token.",
        "Menuning instruksi dengan SFT 28.598 pasangan publik dalam 4 iterasi, tanpa menyembunyikan angka yang jelek.",
        "Menyiapkan evaluasi per-sumber, ekspor ONNX, dan demo in-browser agar siapa pun bisa mencoba tanpa unduhan."
      ],
      results: [
        { label: "bpb validasi", value: "0,8909 → 0,8564 (base → instruct)" },
        { label: "Token pretraining", value: "5,24B dalam 10.000 langkah" },
        { label: "SFT", value: "28.598 pasangan, 4 iterasi" },
        { label: "indonesian_rate", value: "0,28 → 0,36 (dilaporkan jujur)" },
        { label: "Artefak publik", value: "Bobot base + instruct, corpus, repo, demo" }
      ],
      lessons: [
        "Kapasitas 100M adalah batas keras untuk instruction-following — iterasi berikutnya butuh skala parameter lebih besar, bukan sekadar lebih banyak epoch SFT.",
        "Mempublikasikan metrik yang jelek (indonesian_rate 0,36) justru menambah kredibilitas; menyembunyikannya akan merusak klaim 'semua bisa diverifikasi'.",
        "Kualitas corpus (Nolra) lebih menentukan hasil akhir daripada tweaking arsitektur — pipeline data yang bisa direproduksi adalah fondasi."
      ]
    },
    caseStudyEn: {
      problem: "Public language models for Indonesian are almost all fine-tuned derivatives of foreign models: the base weights were never trained on Indonesian text, the data is closed, and the process is not reproducible. I wanted to prove that a small LLM can be built from scratch — corpus, tokenizer, training, evaluation — and published entirely openly and auditable.",
      approach: [
        "Built the Nolra corpus pipeline (5.24B tokens) running entirely on Kaggle CPU — filtering, deduplication, decontamination, FIM, tokenization, sharding — and published it as a separate dataset.",
        "Wrote my own byte-level BPE tokenizer with a 32,000-token vocabulary instead of reusing another model's tokenizer.",
        "Trained a 100M Llama-style decoder-only model (RMSNorm, RoPE, SwiGLU, GQA) for 10,000 steps over 5.24B tokens.",
        "Tuned instructions with SFT on 28,598 public pairs across 4 iterations, without hiding the bad numbers.",
        "Prepared per-source evaluation, ONNX export, and an in-browser demo so anyone can try it without downloads."
      ],
      results: [
        { label: "Validation bpb", value: "0.8909 → 0.8564 (base → instruct)" },
        { label: "Pretraining tokens", value: "5.24B in 10,000 steps" },
        { label: "SFT", value: "28,598 pairs, 4 iterations" },
        { label: "indonesian_rate", value: "0.28 → 0.36 (reported honestly)" },
        { label: "Public artifacts", value: "Base + instruct weights, corpus, repo, demo" }
      ],
      lessons: [
        "100M capacity is a hard limit for instruction-following — the next iteration needs more parameters, not just more SFT epochs.",
        "Publishing bad metrics (indonesian_rate 0.36) adds credibility; hiding them would break the 'everything is verifiable' claim.",
        "Corpus quality (Nolra) matters more than architecture tweaking — a reproducible data pipeline is the foundation."
      ]
    }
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
      { label: "Nolra pipeline repository", href: "https://github.com/NolraLM/Nolra" },
      { label: "Nolra corpus on Hugging Face", href: "https://huggingface.co/datasets/openfloop/nolra-corpus" },
      { label: "Kawi source repository", href: "https://github.com/aryasep-a/Kawi" }
    ],
    caseStudy: {
      problem: "Eksperimen Kawi butuh corpus bilingual Indonesia–Inggris yang bisa diaudit: sumber per dokumen jelas, deduplikasi dan decontamination terdokumentasi, dan lisensinya tidak abu-abu. Dataset pretraining terbuka dengan kualitas itu nyaris tidak ada — jadi saya bangun sendiri pipeline-nya.",
      approach: [
        "Membangun pipeline Nolra dari nol dan menjalankannya sepenuhnya di Kaggle CPU tanpa GPU — bukti bahwa kurasi data berkualitas tidak butuh infrastruktur mahal.",
        "Pipeline bertahap: sumber upstream → filtering dan cleaning → deduplikasi → decontamination → transformasi FIM → tokenisasi → sharding uint16.",
        "Mencatat lisensi per sumber sejak awal (kompilasi ODC-By 1.0) agar publikasi tidak terhambat masalah hak cipta.",
        "Mempublikasikan corpus dan pipeline-nya secara terpisah: NolraLM/Nolra di GitHub, openfloop/nolra-corpus di Hugging Face."
      ],
      results: [
        { label: "Token", value: "11.729.405.914" },
        { label: "Dokumen", value: "12.090.720" },
        { label: "Teks mentah", value: "44,45 GB" },
        { label: "Infrastruktur", value: "Kaggle CPU saja, tanpa GPU" }
      ],
      lessons: [
        "Deduplikasi dan decontamination adalah bagian paling mahal secara komputasi di CPU — harus direncanakan sejak awal, bukan ditemui di tengah jalan.",
        "Mendokumentasikan lisensi per sumber sejak hari pertama menyelamatkan proses publikasi dataset.",
        "Corpus yang sama dipakai untuk pretraining Kawi — kualitas data terbukti lebih menentukan daripada arsitektur."
      ]
    },
    caseStudyEn: {
      problem: "The Kawi experiments needed an auditable bilingual Indonesian–English corpus: clear per-document sources, documented deduplication and decontamination, and unambiguous licensing. Open pretraining datasets of that quality barely existed — so I built the pipeline myself.",
      approach: [
        "Built the Nolra pipeline from scratch and ran it entirely on Kaggle CPU with no GPU — proof that quality data curation doesn't need expensive infrastructure.",
        "Staged pipeline: upstream sources → filtering and cleaning → deduplication → decontamination → FIM transformation → tokenization → uint16 sharding.",
        "Tracked per-source licenses from day one (compilation under ODC-By 1.0) so publication wouldn't stall on copyright questions.",
        "Published the corpus and its pipeline separately: NolraLM/Nolra on GitHub, openfloop/nolra-corpus on Hugging Face."
      ],
      results: [
        { label: "Tokens", value: "11,729,405,914" },
        { label: "Documents", value: "12,090,720" },
        { label: "Raw text", value: "44.45 GB" },
        { label: "Infrastructure", value: "Kaggle CPU only, no GPU" }
      ],
      lessons: [
        "Deduplication and decontamination are the most compute-heavy stages on CPU — plan for them up front, not halfway through.",
        "Documenting per-source licenses from day one saved the dataset publication process.",
        "The same corpus powered Kawi's pretraining — data quality proved more decisive than architecture."
      ]
    }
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
    ],
    caseStudy: {
      problem: "Saya butuh satu halaman yang menyatukan karya, metrik, dan jalur kontak tanpa CMS dan tanpa framework berat — sambil menjadi bukti sendiri bahwa saya bisa membangun software web yang cepat, rapi, dan bisa diuji.",
      approach: [
        "Next.js App Router dengan semua halaman project di-generate statis — konten dan metadata dirender di server.",
        "Design system CSS buatan sendiri (tanpa UI framework): hierarki berbasis tipografi, tema terang/gelap otomatis, satu warna aksen.",
        "Bilingual penuh Indonesia/Inggris dengan canonical + hreflang per halaman, plus structured data JSON-LD.",
        "Pengujian end-to-end dengan Playwright: error console, redirect, clipboard, dan label navigasi."
      ],
      results: [
        { label: "HTML beranda", value: "~65 KB terkompresi" },
        { label: "Dependency runtime", value: "3 (next, react, react-dom)" },
        { label: "Rendering", value: "Statis penuh untuk semua halaman" },
        { label: "Aksesibilitas", value: "Kontras WCAG AA di dua tema" }
      ],
      lessons: [
        "Situs statis dengan nol web font eksternal membuat performa hampir gratis — disiplin dependency adalah fitur.",
        "Portfolio yang kontennya sendiri ada di repo publik membuat klaim 'bisa diverifikasi' tidak sekadar slogan."
      ]
    },
    caseStudyEn: {
      problem: "I needed a single page that ties together work, metrics, and contact paths without a CMS or a heavy framework — while itself proving I can build fast, clean, tested web software.",
      approach: [
        "Next.js App Router with all project pages statically generated — content and metadata rendered on the server.",
        "A hand-rolled CSS design system (no UI framework): type-first hierarchy, automatic light/dark theming, one accent color.",
        "Fully bilingual Indonesian/English with per-page canonical + hreflang, plus JSON-LD structured data.",
        "End-to-end testing with Playwright: console errors, redirects, clipboard, and navigation labels."
      ],
      results: [
        { label: "Homepage HTML", value: "~65 KB compressed" },
        { label: "Runtime dependencies", value: "3 (next, react, react-dom)" },
        { label: "Rendering", value: "Fully static for every page" },
        { label: "Accessibility", value: "WCAG AA contrast in both themes" }
      ],
      lessons: [
        "A static site with zero external web fonts makes performance nearly free — dependency discipline is a feature.",
        "A portfolio whose own content lives in a public repo makes the 'verifiable' claim more than a slogan."
      ]
    }
  }
];
export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
