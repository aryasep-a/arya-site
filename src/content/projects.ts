export type ProjectFact = { label: string; value: string };
export type ProjectLink = { label: string; href: string };
export type ProjectSection = { title: string; body: string; details?: string[] };
export type LocalizedProject = {
  eyebrow: string;
  status: string;
  summary: string;
  facts: ProjectFact[];
  overview: string;
  sections: ProjectSection[];
};
export type Project = {
  slug: "kawi" | "kawi-corpus" | "portfolio";
  name: string;
  eyebrow: string;
  status: string;
  summary: string;
  facts: ProjectFact[];
  en: LocalizedProject;
  overview: string;
  sections: ProjectSection[];
  stack: string[];
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "kawi",
    name: "Kawi",
    eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
    status: "TRAINING SNAPSHOT · 14 DEC 2026",
    summary: "Eksperimen model bahasa bilingual Indonesia–Inggris yang dibangun dari nol.",
    facts: [
      { label: "Target eksperimen", value: "100M parameters" },
      { label: "Langkah training", value: "8,406 / 10,000" },
      { label: "Progres snapshot", value: "84.06%" },
      { label: "Token diproses", value: "~4.41B / 5.24B" },
      { label: "Validation loss", value: "2.3231" },
      { label: "Tanggal laporan", value: "14 Dec 2026" },
    ],
    overview: "Kawi adalah eksperimen model bahasa bilingual Indonesia–Inggris berbasis decoder-only yang diimplementasikan dari nol menggunakan PyTorch. Tujuannya adalah mempelajari dan membangun seluruh alur model bahasa, bukan sekadar menghubungkan aplikasi ke API model yang sudah jadi. Angka progres di halaman ini merupakan snapshot laporan, bukan telemetry live. Eksperimen 100M belum terverifikasi selesai atau dirilis ke publik.",
    sections: [
      {
        title: "Tujuan dan ruang lingkup",
        body: "Kawi dibuat sebagai eksperimen teknis untuk memahami proses pembangunan model bahasa dari fondasi: mulai dari data, tokenizer, arsitektur, pretraining, sampai evaluasi dan ekspor model. Fokus bahasanya adalah Bahasa Indonesia dan Inggris.",
        details: [
          "Arsitektur dan training pipeline diimplementasikan sendiri dengan PyTorch.",
          "Tidak menggunakan bobot pretrained atau distillation dari model lain.",
          "Kawi saat ini adalah eksperimen pretraining, bukan chatbot atau asisten percakapan siap pakai.",
        ],
      },
      {
        title: "Arsitektur model",
        body: "Kawi menggunakan arsitektur decoder-only bergaya Llama. Komponen utamanya dipilih untuk membangun model autoregresif yang memprediksi token berikutnya berdasarkan konteks sebelumnya.",
        details: [
          "RMSNorm untuk normalisasi.",
          "Rotary Position Embeddings (RoPE) untuk informasi posisi.",
          "SwiGLU sebagai feed-forward activation.",
          "Grouped-query attention (GQA) dan tied embeddings.",
        ],
      },
      {
        title: "Tokenizer dan representasi teks",
        body: "Sebelum teks masuk ke model, tokenizer byte-level BPE memecah teks menjadi unit token yang dapat diproses. Tokenizer Kawi dibuat sendiri dengan vocabulary 32.000 token dan aset tokenizer-nya dikelola bersama pipeline data.",
        details: [
          "Byte-level BPE membantu menangani teks multibahasa dan karakter yang tidak umum.",
          "Token adalah unit representasi teks untuk model, bukan selalu satu kata utuh.",
          "Tokenizer dan corpus adalah komponen yang saling terhubung, tetapi dataset memiliki halaman dokumentasi tersendiri.",
        ],
      },
      {
        title: "Alur data dan training",
        body: "Pipeline mengubah sumber teks menjadi shard token yang dapat dibaca saat training. Proses utamanya mencakup pengumpulan sumber, filtering, cleaning, deduplikasi, decontamination, transformasi fill-in-the-middle (FIM) untuk data kode, tokenisasi, sharding, pretraining, evaluasi, dan ekspor ONNX.",
        details: [
          "Konfigurasi eksperimen 100M yang terdokumentasi menggunakan sequence length 1.024, FIM 0.5, dan data mix a3 dengan porsi technical data 25%.",
          "Corpus publik mendokumentasikan sumber dan proses dataset secara lebih rinci pada halaman kawi-corpus.",
          "Training dijalankan bertahap dan dapat dilanjutkan dari checkpoint ketika komputasi tersedia.",
        ],
      },
      {
        title: "Snapshot training terakhir",
        body: "Laporan sesi keempat bertanggal 14 Desember 2026 mencatat 8.406 dari 10.000 langkah (84,06%), sekitar 4,41 miliar dari target 5,24 miliar token, dan validation loss 2.3231. Angka tersebut menggambarkan satu snapshot eksperimen, bukan skor kecerdasan atau status live.",
        details: [
          "Sesi berhenti normal ketika batas waktu tercapai setelah kuota GPU mingguan Kaggle habis; bukan karena training crash.",
          "Saat laporan dibuat, sesi berikutnya direncanakan setelah reset kuota pada 20 Desember 2026.",
          "Validation loss mengukur kesalahan prediksi pada data validasi dan harus dibaca bersama evaluasi lain.",
        ],
      },
      {
        title: "Checkpoint dan status rilis",
        body: "Belum ada checkpoint utama Kawi-100M yang dikonfirmasi tersedia untuk publik. Artefak publik yang ada memiliki fungsi berbeda dan tidak boleh dianggap sebagai model 100M yang sedang dilatih.",
        details: [
          "Kawi-20M adalah baseline eksperimen publik sekitar 21,7 juta parameter, bukan model Instruct dan bukan checkpoint 100M.",
          "kawi-tiny memiliki 2.146.624 parameter dan digunakan untuk memvalidasi pipeline dari data sampai ekspor, bukan sebagai model bahasa yang siap digunakan.",
          "Checkpoint utama 100M masih privat dan belum ada rilis publik yang dapat diunduh.",
        ],
      },
      {
        title: "Evaluasi, batasan, dan pekerjaan berikutnya",
        body: "Training loss saja tidak cukup untuk menyatakan model berguna. Evaluasi Kawi mencakup metrik seperti bits-per-byte dan pengujian tugas tertentu. Catatan eksperimen juga menyebut perbandingan agregat antar-data mix tidak selalu apple-to-apple, jumlah run terbatas, dan belum menggunakan seed berulang.",
        details: [
          "Hasil ablation dipakai untuk memilih konfigurasi, bukan sebagai metrik performa model 100M terkini.",
          "Converter SFT untuk beberapa sumber sudah tersedia, tetapi finalisasi dataset instruksi, fine-tuning, dan evaluasi Instruct belum terverifikasi selesai.",
          "Langkah berikutnya adalah melanjutkan pretraining, memeriksa checkpoint, memperluas evaluasi, dan hanya merilis artefak setelah melewati pemeriksaan rilis.",
        ],
      },
    ],
    en: {
      eyebrow: "LANGUAGE MODEL / FROM SCRATCH",
      status: "TRAINING SNAPSHOT · 14 DEC 2026",
      summary: "A from-scratch bilingual Indonesian–English language-model experiment.",
      facts: [
        { label: "Experiment target", value: "100M parameters" },
        { label: "Training steps", value: "8,406 / 10,000" },
        { label: "Snapshot progress", value: "84.06%" },
        { label: "Tokens processed", value: "~4.41B / 5.24B" },
        { label: "Validation loss", value: "2.3231" },
        { label: "Report date", value: "14 Dec 2026" },
      ],
      overview: "Kawi is a bilingual Indonesian–English decoder-only language-model experiment implemented from scratch in PyTorch. Its purpose is to explore the full language-model pipeline rather than simply connect an application to an existing model API. The progress figures are a dated report snapshot, not live telemetry. The 100M experiment is not confirmed complete or publicly released.",
      sections: [
        {
          title: "Purpose and scope",
          body: "Kawi is a technical experiment to understand how a language model is built from its foundations: data, tokenizer, architecture, pretraining, evaluation and export. Its language focus is Indonesian and English.",
          details: [
            "The architecture and training pipeline are implemented in PyTorch.",
            "It uses no pretrained weights or distillation from another model.",
            "Kawi is currently a pretraining experiment, not a ready-to-use chatbot or conversational assistant.",
          ],
        },
        {
          title: "Model architecture",
          body: "Kawi uses a Llama-style decoder-only architecture. Its main components are selected to build an autoregressive model that predicts the next token from its preceding context.",
          details: [
            "RMSNorm for normalization.",
            "Rotary Position Embeddings (RoPE) for positional information.",
            "SwiGLU as the feed-forward activation.",
            "Grouped-query attention (GQA) and tied embeddings.",
          ],
        },
        {
          title: "Tokenizer and text representation",
          body: "Before text enters the model, a custom byte-level BPE tokenizer splits it into processable token units. Kawi's tokenizer has a 32,000-token vocabulary, with its assets managed alongside the data pipeline.",
          details: [
            "Byte-level BPE helps handle multilingual text and uncommon characters.",
            "A token is a text representation unit, not necessarily a whole word.",
            "The tokenizer and corpus are connected components, while the dataset has its own detailed case study.",
          ],
        },
        {
          title: "Data and training pipeline",
          body: "The pipeline turns raw text sources into token shards that can be consumed during training. Its main stages are source collection, filtering, cleaning, deduplication, decontamination, fill-in-the-middle (FIM) transformation for code, tokenization, sharding, pretraining, evaluation and ONNX export.",
          details: [
            "The documented 100M experiment recipe uses a 1,024 sequence length, FIM 0.5 and the a3 data mix with 25% technical data.",
            "The public corpus case study documents dataset sources and processing in more detail.",
            "Training runs in stages and can resume from a checkpoint when compute is available.",
          ],
        },
        {
          title: "Latest training snapshot",
          body: "The session-four report dated 14 December 2026 records 8,406 of 10,000 steps (84.06%), approximately 4.41 billion of a 5.24 billion token target, and validation loss 2.3231. These values describe one experiment snapshot, not an intelligence score or live status.",
          details: [
            "The session stopped normally at its time limit after the weekly Kaggle GPU quota ran out; it was not a training crash.",
            "At the time of the report, the next session was planned after the quota reset on 20 December 2026.",
            "Validation loss measures prediction error on held-out data and must be read alongside other evaluations.",
          ],
        },
        {
          title: "Checkpoints and release status",
          body: "There is no confirmed public Kawi-100M main checkpoint. Existing public artifacts serve different purposes and must not be presented as the 100M model currently being trained.",
          details: [
            "Kawi-20M is a public experimental baseline of about 21.7 million parameters, not an Instruct model and not the 100M checkpoint.",
            "kawi-tiny has 2,146,624 parameters and validates the pipeline from data through export; it is not a usable language model.",
            "The main 100M checkpoint remains private and there is no confirmed public release to download.",
          ],
        },
        {
          title: "Evaluation, limitations and next steps",
          body: "Training loss alone cannot establish usefulness. Kawi evaluation includes metrics such as bits-per-byte and task-specific tests. Experiment notes also state that aggregate comparisons across data mixes are not always directly comparable, runs are limited, and repeated seeds have not been used.",
          details: [
            "Ablation results informed configuration choices; they are not current 100M model performance metrics.",
            "An SFT converter for several sources exists, but final instruction-dataset assembly, fine-tuning and Instruct evaluation are not verified complete.",
            "Next steps are to resume pretraining, inspect the checkpoint, broaden evaluation and release artifacts only after release checks.",
          ],
        },
      ],
    },
    stack: ["Python", "PyTorch", "Decoder-only Transformer", "RMSNorm", "RoPE", "SwiGLU", "GQA", "Byte-level BPE", "Pretraining", "Evaluation", "ONNX"],
    links: [
      { label: "Source repository", href: "https://github.com/aryasep-a/Kawi" },
      { label: "Kawi-20M public baseline", href: "https://huggingface.co/KawiLM/kawi-20m-ckpt-a0" },
      { label: "kawi-tiny pipeline checkpoint", href: "https://huggingface.co/KawiLM/kawi-tiny" },
      { label: "kawi-corpus dataset", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
    ],
  },
  {
    slug: "kawi-corpus",
    name: "kawi-corpus",
    eyebrow: "PRETRAINING DATASET",
    status: "PUBLIC DATASET",
    summary: "Dataset pretraining bilingual yang dipublikasikan untuk mendukung eksperimen Kawi.",
    facts: [
      { label: "Token train + validation", value: "11,729,405,914" },
      { label: "Dokumen", value: "12,090,720" },
      { label: "Teks mentah", value: "44.45 GB" },
      { label: "Bagian utama", value: "12" },
      { label: "Dataset diperiksa", value: "15 Dec 2026" },
    ],
    overview: "kawi-corpus adalah dataset teks publik untuk eksperimen pretraining Kawi. Angka yang ditampilkan berasal dari dataset card dan mencakup gabungan train serta validation. Ukuran dataset tidak sama dengan jumlah token yang sudah diproses oleh satu sesi training model.",
    sections: [
      {
        title: "Tujuan dan cakupan dataset",
        body: "Corpus menyatukan berbagai sumber teks untuk membantu model mempelajari pola Bahasa Indonesia, Inggris, dan kode. Dataset utama dibagi menjadi 12 bagian utama pretraining. Dataset ini merupakan proyek data tersendiri yang mendukung Kawi, bukan model bahasa yang berdiri sendiri.",
        details: [
          "Total train + validation: 11.729.405.914 token.",
          "Jumlah dokumen: 12.090.720.",
          "Ukuran teks mentah: 44,45 GB.",
          "Dua bagian tambahan FIM-0, pynf-p00 dan codenf-p00, sekitar 2,4 miliar token, diterbitkan untuk kontrol ablation/reproducibility dan tidak termasuk dalam mix pretraining 100M.",
        ],
      },
      {
        title: "Sumber data",
        body: "Dataset card mencatat sejumlah kelompok sumber upstream. Sumber dipilih untuk menyediakan campuran teks umum, materi edukasi, dokumentasi teknis, kode dan konten Bahasa Indonesia.",
        details: [
          "BigCode StarCoderData dan Python-Edu untuk kode serta materi pemrograman.",
          "SmolLM/FineWeb-Edu dan FineWeb-2 Indonesian untuk teks web dan materi edukasi.",
          "Wikipedia Bahasa Indonesia serta data teknis Stack Exchange.",
          "Sumber upstream dapat memiliki ketentuan penggunaan dan atribusi masing-masing.",
        ],
      },
      {
        title: "Proses pengolahan",
        body: "Data mentah tidak langsung dimasukkan ke model. Pipeline melakukan penyaringan dan penyiapan agar data lebih konsisten, mengurangi pengulangan, dan membantu menghindari kebocoran data evaluasi.",
        details: [
          "Filtering dan cleaning untuk membuang atau memperbaiki konten yang tidak sesuai.",
          "Deduplication untuk mengurangi dokumen atau potongan teks berulang.",
          "Decontamination untuk mengurangi kontaminasi terhadap data evaluasi.",
          "Fill-in-the-middle (FIM) transformation diterapkan pada bagian kode sebelum tokenisasi.",
          "Tokenization dan sharding mengubah hasil akhir menjadi bagian data yang siap dibaca saat training.",
        ],
      },
      {
        title: "Format publikasi dan provenance",
        body: "Dataset dipublikasikan sebagai binary uint16 token shards dengan pembatas dokumen BOS/EOS, disertai file tokenizer. Informasi provenance per dokumen dipertahankan agar asal data dapat ditelusuri.",
        details: [
          "Shard token disimpan dalam format uint16.",
          "Aset tokenizer ikut tersedia di repository dataset.",
          "Dataset card menyediakan informasi sumber dan jalur untuk mengajukan permintaan penghapusan melalui GitHub Issues Kawi.",
        ],
      },
      {
        title: "Lisensi dan batas penggunaan",
        body: "Lisensi kompilasi dataset adalah ODC-By 1.0. Namun, lisensi kompilasi tidak menghapus ketentuan dari sumber upstream. Sebagian sumber memiliki kewajiban atribusi, share-alike atau akses gated, sehingga pengguna tetap perlu memeriksa syarat setiap sumber.",
        details: [
          "Jangan menganggap seluruh teks dalam corpus memiliki satu lisensi sumber yang seragam.",
          "Periksa dataset card dan persyaratan upstream sebelum redistribusi atau penggunaan komersial.",
          "Dataset card adalah rujukan utama untuk daftar sumber, atribusi dan pembaruan dataset.",
        ],
      },
    ],
    en: {
      eyebrow: "PRETRAINING DATASET",
      status: "PUBLIC DATASET",
      summary: "A public bilingual pretraining dataset built to support Kawi experiments.",
      facts: [
        { label: "Train + validation tokens", value: "11,729,405,914" },
        { label: "Documents", value: "12,090,720" },
        { label: "Raw text", value: "44.45 GB" },
        { label: "Primary parts", value: "12" },
        { label: "Dataset checked", value: "15 Dec 2026" },
      ],
      overview: "kawi-corpus is a public text dataset for Kawi pretraining experiments. The figures shown come from the dataset card and combine train and validation. Dataset size is not the same as the number of tokens processed by a particular model-training session.",
      sections: [
        {
          title: "Purpose and dataset scope",
          body: "The corpus combines text sources to help a model learn patterns in Indonesian, English and code. The primary dataset is divided into 12 primary pretraining parts. It is a data project that supports Kawi, not a standalone language model.",
          details: [
            "Train + validation total: 11,729,405,914 tokens.",
            "Document count: 12,090,720.",
            "Raw text size: 44.45 GB.",
            "Two additional FIM-0 parts, pynf-p00 and codenf-p00, contain approximately 2.4 billion tokens for ablation controls/reproducibility and are not part of the 100M pretraining mix.",
          ],
        },
        {
          title: "Data sources",
          body: "The dataset card lists several groups of upstream sources. They provide a mixture of general text, educational material, technical documentation, code and Indonesian-language content.",
          details: [
            "BigCode StarCoderData and Python-Edu for code and programming material.",
            "SmolLM/FineWeb-Edu and FineWeb-2 Indonesian for web text and educational material.",
            "Indonesian Wikipedia and technical Stack Exchange data.",
            "Upstream sources may each carry their own usage and attribution terms.",
          ],
        },
        {
          title: "Processing pipeline",
          body: "Raw data is not sent directly into the model. The pipeline filters and prepares content for consistency, reduces repetition and helps avoid evaluation-data leakage.",
          details: [
            "Filtering and cleaning remove or repair unsuitable content.",
            "Deduplication reduces repeated documents and text passages.",
            "Decontamination helps reduce overlap with evaluation data.",
            "Fill-in-the-middle (FIM) transformation is applied to code portions before tokenization.",
            "Tokenization and sharding turn the result into data chunks that can be read during training.",
          ],
        },
        {
          title: "Published format and provenance",
          body: "The dataset is published as binary uint16 token shards with BOS/EOS document boundaries, alongside tokenizer files. Per-document provenance is preserved so sources can be traced.",
          details: [
            "Token shards use the uint16 format.",
            "Tokenizer assets are included in the dataset repository.",
            "The dataset card records source information and points to Kawi GitHub Issues for removal requests.",
          ],
        },
        {
          title: "Licensing and usage limits",
          body: "The compilation license is ODC-By 1.0. However, a compilation license does not erase upstream terms. Some sources have additional attribution, share-alike or gated-access requirements, so users should review the conditions for each source.",
          details: [
            "Do not assume every text in the corpus has one uniform source license.",
            "Check the dataset card and upstream requirements before redistribution or commercial use.",
            "The dataset card is the primary reference for source lists, attribution and dataset updates.",
          ],
        },
      ],
    },
    stack: ["Python", "Hugging Face Datasets", "Data Processing", "Deduplication", "Decontamination", "FIM", "Byte-level BPE", "uint16 Token Shards"],
    links: [
      { label: "Open dataset on Hugging Face", href: "https://huggingface.co/datasets/KawiLM/kawi-corpus" },
      { label: "Kawi source repository", href: "https://github.com/aryasep-a/Kawi" },
    ],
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
      { label: "Hosting", value: "Vercel" },
    ],
    overview: "Arya Portfolio adalah website personal untuk memperkenalkan pembuatnya, menampilkan karya pilihan dan menyediakan jalur kontak. Konten proyek dipisah ke halaman studi kasus agar beranda tetap ringkas.",
    sections: [
      {
        title: "Struktur dan teknologi",
        body: "Website dibangun menggunakan Next.js App Router, React dan TypeScript. Konten profil serta proyek dikelola sebagai data terstruktur, sedangkan halaman detail dirender melalui route terpisah.",
        details: [
          "Halaman Indonesia dan Inggris memiliki route tersendiri.",
          "Kawi, kawi-corpus dan Arya Portfolio memiliki halaman detail terpisah.",
          "Metadata, sitemap, robots dan Open Graph disiapkan untuk kebutuhan berbagi dan mesin pencari.",
        ],
      },
      {
        title: "Pengalaman pengguna",
        body: "Antarmuka menggunakan gaya visual netral yang terinspirasi desktop dan mobile modern, tanpa meniru aset sistem operasi tertentu. Navigasi desktop dan dock mobile mengikuti urutan Home, Profil, Karya dan Kontak.",
        details: [
          "Tampilan responsif dengan hierarki teks dan jarak yang konsisten.",
          "Animasi CSS ringan dan dukungan prefers-reduced-motion.",
          "Email disalin melalui kontrol clipboard, bukan ditampilkan sebagai teks atau mailto link.",
        ],
      },
      {
        title: "Kualitas dan deployment",
        body: "Pemeriksaan kualitas dilakukan melalui ESLint, TypeScript, build produksi dan Playwright. Deployment target proyek adalah Vercel.",
        details: [
          "Pengujian mencakup rute, navigasi, keyboard, overflow, kontras dan reduced motion.",
          "Lighthouse digunakan sebagai pemeriksaan tambahan untuk performance, accessibility, best practices dan SEO.",
          "Perubahan di branch tidak dianggap live sampai deployment production diverifikasi.",
        ],
      },
    ],
    en: {
      eyebrow: "PERSONAL WEBSITE",
      status: "ACTIVE DEVELOPMENT",
      summary: "A personal website to document selected work and provide direct contact paths.",
      facts: [
        { label: "Framework", value: "Next.js App Router" },
        { label: "Language", value: "TypeScript" },
        { label: "UI", value: "React + CSS" },
        { label: "Hosting", value: "Vercel" },
      ],
      overview: "Arya Portfolio is a personal website that introduces its creator, presents selected work and provides contact paths. Project content lives on separate case-study pages so the home page stays concise.",
      sections: [
        {
          title: "Structure and technology",
          body: "The website uses Next.js App Router, React and TypeScript. Profile and project content is managed as structured data, while detail pages are rendered through separate routes.",
          details: [
            "Indonesian and English pages have separate routes.",
            "Kawi, kawi-corpus and Arya Portfolio each have their own detail page.",
            "Metadata, sitemap, robots and Open Graph support sharing and search engines.",
          ],
        },
        {
          title: "User experience",
          body: "The interface uses a restrained visual style inspired by modern desktop and mobile design without copying operating-system assets. Desktop navigation and the mobile dock follow Home, Profile, Work and Contact order.",
          details: [
            "Responsive layouts with consistent type hierarchy and spacing.",
            "Lightweight CSS animation and prefers-reduced-motion support.",
            "Email is copied through a clipboard control rather than exposed as plain text or a mailto link.",
          ],
        },
        {
          title: "Quality and deployment",
          body: "Quality checks use ESLint, TypeScript, a production build and Playwright. The project's deployment target is Vercel.",
          details: [
            "Tests cover routes, navigation, keyboard access, overflow, contrast and reduced motion.",
            "Lighthouse adds checks for performance, accessibility, best practices and SEO.",
            "A branch change is not considered live until a production deployment is verified.",
          ],
        },
      ],
    },
    stack: ["Next.js App Router", "React", "TypeScript", "Custom CSS", "Playwright", "Lighthouse", "Vercel"],
    links: [
      { label: "GitHub repository", href: "https://github.com/aryasep-a/arya-site" },
      { label: "Live website", href: "https://aryaseptian.my.id" },
    ],
  },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
