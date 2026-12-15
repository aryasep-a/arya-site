export type LocalizedText = { id: string; en: string };
type JourneyItem = { year: string; title: LocalizedText; body: LocalizedText; tags: string[]; historical?: boolean; current?: boolean };

export const profileStory = {
  title: {
    id: "Cerita di balik karya.",
    en: "The story behind the work.",
  },
  subtitle: {
    id: "Saya Arya. Ini perjalanan belajar, eksperimen, dan hal-hal yang saya bangun dari nol.",
    en: "I’m Arya. This is the story of what I’ve learned, tried, and built from the ground up.",
  },
  tldr: {
    title: { id: "Versi singkatnya", en: "The short version" },
    body: {
      id: "Saya developer otodidak dari Tangerang. Mulai belajar membuat website pada 2020, lalu berkembang ke bot, backend, tools game, dan sekarang eksperimen membangun model bahasa AI sendiri bernama Kawi. Saya belajar paling banyak dengan mencoba, mengirim hasil, menemukan yang salah, lalu memperbaikinya.",
      en: "I’m a self-taught developer from Tangerang. I started with websites in 2020, moved into bots, backend systems and game tools, and now I’m building an experimental language model called Kawi. Most of my learning comes from making things, shipping them, finding what breaks, and improving them.",
    },
    facts: [
      { label: { id: "Mulai belajar", en: "Started learning" }, value: "2020" },
      { label: { id: "Berbasis", en: "Based in" }, value: "Tangerang, Indonesia" },
      { label: { id: "Cara belajar", en: "How I learn" }, value: { id: "Otodidak lewat proyek", en: "Self-taught through projects" } },
    ],
  },
  intro: {
    title: { id: "Saya belajar dengan membangun.", en: "I learn by building." },
    paragraphs: [
      {
        id: "Saya tidak memulai dari jalur yang rapi atau kurikulum yang selalu jelas. Saya mulai dari rasa penasaran: bagaimana sebuah website dibuat, bagaimana bot bisa bekerja otomatis, bagaimana sebuah tools bisa membantu orang melakukan sesuatu. Setiap pertanyaan membawa saya ke proyek berikutnya.",
        en: "My path didn’t start with a neat curriculum or a perfectly mapped-out plan. It started with curiosity: how a website works, how a bot can automate a task, how a tool can make something easier. Each question led me to the next project.",
      },
      {
        id: "Seiring waktu, fokus saya berubah. Dari membuat tampilan sederhana, saya belajar menghubungkan sistem, mengelola data dan server, sampai memahami bagaimana model AI dilatih. Saya masih belajar, dan saya lebih suka menunjukkan proses serta batasannya daripada mengaku sudah menguasai semuanya.",
        en: "Over time, the focus changed. I went from building simple interfaces to connecting systems, managing data and servers, and understanding how AI models are trained. I’m still learning, and I’d rather show the process and its limits than pretend I’ve mastered everything.",
      },
    ],
  },
  journeyTitle: { id: "Perjalanan sejauh ini", en: "The journey so far" },
  journeyIntro: {
    id: "Bukan daftar gelar atau jabatan. Ini rangkuman hal yang saya pelajari dan bangun di setiap fase.",
    en: "Not a list of degrees or job titles. These are the things I learned and built along the way.",
  },
  journey: [
    {
      year: "2020",
      title: { id: "Mulai dari HTML dan CSS", en: "Starting with HTML and CSS" },
      body: {
        id: "Saya mulai membuat halaman website sederhana. Dari situ saya belajar struktur halaman, styling, dan bagaimana mengubah ide menjadi sesuatu yang bisa dibuka lewat browser.",
        en: "I started by making simple web pages. That taught me page structure, styling, and how to turn an idea into something people could open in a browser.",
      },
      tags: ["HTML", "CSS"],
    },
    {
      year: "2021",
      title: { id: "Mulai memahami JavaScript", en: "Learning JavaScript" },
      body: {
        id: "Saya mulai mengeksplorasi interaksi website dan membongkar cara kerja kode yang sudah ada. GitHub perlahan menjadi tempat belajar: membaca proyek orang lain, mencoba, mengubah, lalu memahami kenapa sesuatu bekerja.",
        en: "I began exploring web interactions and learning by taking existing code apart. GitHub gradually became a classroom: reading other projects, experimenting, changing things, and figuring out why they worked.",
      },
      tags: ["JavaScript", "GitHub"],
    },
    {
      year: "2022–2023",
      title: { id: "Python, bot, dan otomasi", en: "Python, bots, and automation" },
      body: {
        id: "Saya masuk ke pengembangan bot Telegram dan otomasi. Saya belajar Python, Pyrogram/Telethon, membaca API, serta menghubungkan bot dengan database. Proyek bot musik menjadi salah satu pengalaman panjang yang mengajarkan soal perawatan sistem, bukan hanya membuatnya berjalan sekali.",
        en: "I moved into Telegram bot development and automation. I learned Python, Pyrogram/Telethon, APIs, and connecting bots to databases. A music-bot project became a longer-running experience that taught me about maintaining a system, not just getting it to work once.",
      },
      tags: ["Python", "Telegram", "Pyrogram", "Telethon"],
      historical: true,
    },
    {
      year: "2023–2024",
      title: { id: "Backend dan server", en: "Backend and servers" },
      body: {
        id: "Saya memperdalam penggunaan MongoDB dan PostgreSQL, serta belajar mengelola VPS dan layanan yang dibutuhkan sebuah bot. Saya juga sempat mengeksplorasi Go untuk otomasi. Di fase ini saya mulai melihat bahwa software bukan cuma tampilan, tetapi juga data, proses, dan sistem yang harus dijaga.",
        en: "I worked more with MongoDB and PostgreSQL, and learned to manage VPS environments and the services a bot needs. I also explored Go for automation. This phase taught me that software is more than a screen: it also means data, processes, and systems that need care.",
      },
      tags: ["MongoDB", "PostgreSQL", "VPS", "Go"],
      historical: true,
    },
    {
      year: "2024–2025",
      title: { id: "Lua dan tools game", en: "Lua and game tools" },
      body: {
        id: "Saya mengeksplorasi Lua/Luau dan membuat tools untuk pengalaman Roblox, termasuk antarmuka musik, emote, pengaturan, dan layar loading. Beberapa tools pernah dijual. Ini pengalaman yang mengajarkan saya memikirkan kebutuhan pengguna, bukan hanya kode di belakangnya.",
        en: "I explored Lua/Luau and built tools for Roblox experiences, including music, emote, settings, and loading interfaces. Some of those tools were sold. It taught me to think about what users need, not just the code behind a feature.",
      },
      tags: ["Lua", "Luau", "Roblox UI"],
      historical: true,
    },
    {
      year: "2025",
      title: { id: "Mulai mendalami cara kerja AI", en: "Studying how AI works" },
      body: {
        id: "Saya mulai mempelajari konsep model bahasa, tokenisasi, attention, dan proses training. Awalnya lebih banyak membaca, mencoba eksperimen kecil, dan memahami mengapa melatih model membutuhkan data serta komputasi yang besar.",
        en: "I began studying language models, tokenization, attention, and training. At first it meant reading, running small experiments, and understanding why training a model takes so much data and computing power.",
      },
      tags: ["LLM concepts", "Tokenization", "Experiments"],
    },
    {
      year: "2026",
      title: { id: "Membangun Kawi", en: "Building Kawi" },
      body: {
        id: "Saya mulai mengerjakan model bahasa sendiri: menyiapkan corpus, membuat tokenizer, membangun arsitektur model, menulis training pipeline, dan mengevaluasi hasilnya. Banyak eksperimen tidak berjalan sesuai harapan. Justru dari run yang gagal dan desain yang harus diulang, saya belajar bagaimana seluruh bagian ini saling terhubung.",
        en: "I started building my own language model: preparing a corpus, creating a tokenizer, implementing the model architecture, writing the training pipeline, and evaluating the results. Many experiments didn’t go as planned. Failed runs and redesigns taught me how all these parts fit together.",
      },
      tags: ["Python", "PyTorch", "Data", "Model training"],
      current: true,
    },
  ] as JourneyItem[],
  workTitle: { id: "Hal-hal yang pernah saya bangun", en: "Things I’ve built" },
  workAreas: [
    {
      title: { id: "Website", en: "Websites" },
      status: { id: "Berlanjut sampai sekarang", en: "Ongoing" },
      body: {
        id: "Dari halaman HTML/CSS sederhana sampai website portfolio modern. Saya mengerjakan struktur, tampilan responsif, interaksi, metadata, dan proses deployment.",
        en: "From simple HTML/CSS pages to a modern portfolio. I work on structure, responsive layouts, interactions, metadata, and deployment.",
      },
      tags: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript"],
      historical: false,
    },
    {
      title: { id: "Bot dan backend", en: "Bots and backend" },
      status: { id: "Pengalaman historis", en: "Historical experience" },
      body: {
        id: "Pernah membangun bot Telegram dan otomasi dengan Python, database, dan VPS. Proyek-proyek ini adalah bagian dari perjalanan belajar, bukan layanan aktif yang sedang saya klaim masih berjalan.",
        en: "I previously built Telegram bots and automation using Python, databases, and VPS hosting. These projects are part of my learning history, not services I’m claiming are still running.",
      },
      tags: ["Python", "Telegram", "MongoDB", "PostgreSQL"],
      historical: true,
    },
    {
      title: { id: "Tools game", en: "Game tools" },
      status: { id: "Pengalaman historis", en: "Historical experience" },
      body: {
        id: "Membuat antarmuka dan tools Roblox dengan Lua/Luau, termasuk fitur musik, emote, pengaturan, dan loading screen. Beberapa tools pernah dijual.",
        en: "Built Roblox interfaces and tools with Lua/Luau, including music, emotes, settings, and loading screens. Some tools were sold.",
      },
      tags: ["Lua", "Luau", "Roblox"],
      historical: true,
    },
    {
      title: { id: "AI dan model bahasa", en: "AI and language models" },
      status: { id: "Fokus saat ini", en: "Current focus" },
      body: {
        id: "Sekarang fokus utama saya adalah Kawi: eksperimen model bahasa bilingual yang dibangun dari nol, beserta dataset dan pipeline training-nya.",
        en: "My main focus now is Kawi: a bilingual language-model experiment built from scratch, together with its dataset and training pipeline.",
      },
      tags: ["Python", "PyTorch", "Transformers", "BPE", "ONNX"],
      historical: false,
    },
  ],
  kawi: {
    title: { id: "Kawi itu apa?", en: "What is Kawi?" },
    lead: {
      id: "Kawi adalah eksperimen membuat model bahasa AI yang belajar memahami pola Bahasa Indonesia dan Inggris dari banyak contoh teks. Kawi belum menjadi asisten percakapan siap pakai, dan bukan model orang lain yang hanya saya ubah sedikit. Arsitektur dan proses training-nya dibangun sendiri di PyTorch tanpa memakai bobot model pra-latih atau distillation.",
      en: "Kawi is an experiment to build an AI language model that learns patterns in Indonesian and English from large amounts of text. It is not yet a ready-to-use conversational assistant. Its architecture and training process are implemented in PyTorch without using pretrained model weights or distillation from another model.",
    },
    whyTitle: { id: "Kenapa saya membangunnya?", en: "Why am I building it?" },
    why: { id: "Saya ingin memahami bagaimana model bahasa dibuat sampai ke bagian dasarnya, bukan hanya memakai model atau API yang sudah jadi. Kawi menjadi proyek belajar sekaligus eksperimen untuk membangun model yang berfokus pada Bahasa Indonesia dan Inggris.", en: "I want to understand how a language model is made down to its foundations, not only use an existing model or API. Kawi is both a learning project and an experiment in building a model focused on Indonesian and English." },
    analogyTitle: { id: "Bayangkan seperti mengajari seseorang membaca", en: "Think of it like teaching someone to read" },
    analogy: {
      id: "Sebelum bisa menyusun jawaban, model perlu mempelajari pola bahasa dari banyak contoh. Dalam Kawi, saya menyiapkan bahan bacaan digital, memecah teks menjadi potongan kecil yang bisa diproses komputer, lalu melatih model untuk menebak bagian teks berikutnya. Dari proses berulang itulah model belajar pola.",
      en: "Before it can produce text, a model needs to learn language patterns from many examples. For Kawi, I prepare digital reading material, split text into small pieces a computer can process, then train the model to predict what comes next. Repeating that process is how it learns patterns.",
    },
    steps: [
      {
        title: { id: "1. Menyiapkan bahan bacaan", en: "1. Prepare the reading material" },
        body: { id: "Kumpulan teks disebut corpus. Saya mengumpulkan sumber, membersihkan isi, menghapus duplikasi, lalu membaginya menjadi bagian yang rapi.", en: "The collection of text is called a corpus. I gather sources, clean the content, remove duplicates, and organize it into consistent parts." },
      },
      {
        title: { id: "2. Memecah teks", en: "2. Split the text" },
        body: { id: "Tokenizer mengubah teks menjadi potongan kecil bernama token. Ibaratnya seperti menyusun bahasa dari kepingan yang bisa dikenali komputer.", en: "A tokenizer turns text into small pieces called tokens, a bit like breaking language into reusable pieces a computer can recognize." },
      },
      {
        title: { id: "3. Membangun model", en: "3. Build the model" },
        body: { id: "Model adalah jaringan komputasi yang mempelajari hubungan antar-token. Arsitektur Kawi ditulis sendiri menggunakan PyTorch, bukan mengambil bobot model siap pakai.", en: "The model is a computational network that learns relationships between tokens. Kawi’s architecture is implemented in PyTorch rather than starting from ready-made model weights." },
      },
      {
        title: { id: "4. Melatih berulang kali", en: "4. Train repeatedly" },
        body: { id: "Saat pretraining, model berulang kali mencoba memprediksi token berikutnya dan memperbaiki bobotnya berdasarkan kesalahan. Proses ini membutuhkan komputasi besar dan dijalankan bertahap.", en: "During pretraining, the model repeatedly predicts the next token and adjusts its internal weights based on errors. This takes substantial computing power and runs in stages." },
      },
      {
        title: { id: "5. Menguji hasilnya", en: "5. Evaluate the result" },
        body: { id: "Training loss saja tidak cukup. Model perlu diuji pada data yang tidak dipakai untuk belajar dan berbagai tugas sebelum layak disebut berguna atau dirilis.", en: "Training loss alone is not enough. The model must be tested on data it hasn’t trained on and across different tasks before it can be called useful or ready for release." },
      },
    ],
    facts: [
      { label: { id: "Target eksperimen", en: "Experiment target" }, value: "100M parameters" },
      { label: { id: "Bahasa", en: "Languages" }, value: { id: "Indonesia + Inggris", en: "Indonesian + English" } },
      { label: { id: "Framework", en: "Framework" }, value: "PyTorch" },
      { label: { id: "Tokenizer", en: "Tokenizer" }, value: "Byte-level BPE · 32K vocabulary" },
    ],
    progressTitle: { id: "Progres training terakhir yang terdokumentasi", en: "Latest documented training progress" },
    progressDate: { id: "Snapshot laporan · 14 Desember 2026 · bukan data live", en: "Dated snapshot · report dated 14 December 2026 · not live data" },
    progressSteps: "8.406 / 10.000",
    progressPercent: "84,06%",
    progressTokens: "±4,41 miliar / 5,24 miliar token",
    progressLoss: "2.3231",
    sessionNote: { id: "Sesi keempat berhenti normal saat batas waktu tercapai setelah kuota GPU mingguan Kaggle habis, bukan karena training crash. Saat laporan dibuat, sesi berikutnya direncanakan setelah reset kuota pada 20 Desember 2026.", en: "Session four stopped normally when its time limit was reached after the weekly Kaggle GPU quota ran out. It was not a training crash. At the time of the report, the next session was planned after the quota reset on 20 December 2026." },
    progressExplanation: {
      id: "84,06% berarti 8.406 dari 10.000 langkah training yang direncanakan, bukan skor kecerdasan atau kualitas model. Validation loss mengukur kesalahan prediksi pada data pengujian; angka ini berguna untuk membandingkan proses training, tetapi bukan nilai rapor yang bisa sendirian membuktikan model sudah pintar.",
      en: "84.06% means 8,406 of the 10,000 planned training steps, not an intelligence or quality score. Validation loss measures prediction error on held-out data. It helps compare training progress, but it cannot prove on its own that a model is intelligent.",
    },
    corpus: {
      id: "Dataset kawi-corpus yang dipublikasikan berisi 11.729.405.914 token untuk train + validation, 12.090.720 dokumen, dan 44,45 GB teks mentah. Ini ukuran kumpulan data, bukan jumlah token yang sudah dipelajari model 100M.",
      en: "The public kawi-corpus dataset contains 11,729,405,914 train + validation tokens, 12,090,720 documents, and 44.45 GB of raw text. This describes the dataset size, not how many tokens the 100M model has already learned from.",
    },
    limitationsTitle: { id: "Yang belum selesai", en: "What is not finished yet" },
    limitations: [
      { id: "Training model 100M belum terverifikasi selesai pada snapshot terakhir.", en: "The 100M model training was not confirmed complete in the latest snapshot." },
      { id: "Checkpoint utama 100M masih privat; belum ada rilis publik yang bisa diunduh.", en: "The main 100M checkpoint is private; there is no public release to download yet." },
      { id: "Tahap fine-tuning agar model mengikuti instruksi dan menjadi asisten percakapan belum selesai.", en: "Fine-tuning to follow instructions and behave as a conversational assistant is not complete." },
      { id: "Checkpoint Kawi-20M yang publik adalah baseline eksperimen 21,7 juta parameter. kawi-tiny sekitar 2,1 juta parameter hanya untuk memvalidasi pipeline, bukan model utama.", en: "The public Kawi-20M checkpoint is a 21.7M-parameter experimental baseline. kawi-tiny, at about 2.1M parameters, only validates the pipeline; neither is the main model." },
    ],
    nextTitle: { id: "Langkah berikutnya", en: "What comes next" },
    next: [
      { id: "Melanjutkan pretraining dari checkpoint setelah kuota komputasi tersedia.", en: "Resume pretraining from the checkpoint when compute quota is available." },
      { id: "Memeriksa checkpoint akhir dan menjalankan evaluasi yang lebih lengkap.", en: "Verify the final checkpoint and run a broader evaluation." },
      { id: "Menyelesaikan persiapan data instruksi, lalu fine-tuning dan evaluasi jika hasilnya layak.", en: "Finish preparing instruction data, then fine-tune and evaluate if the results justify it." },
      { id: "Membagikan hasil dan artefak publik ketika sudah melewati pemeriksaan rilis.", en: "Publish results and public artifacts once release checks are met." },
    ],
  },
  sourcesTitle: { id: "Baca dan periksa sendiri", en: "Explore the work yourself" },
  sources: [
    {
      label: { id: "Repository Kawi", en: "Kawi source repository" },
      href: "https://github.com/aryasep-a/Kawi",
      description: { id: "Kode, dokumentasi arsitektur, training, dan evaluasi.", en: "Code, architecture notes, training, and evaluation." },
    },
    {
      label: { id: "Dataset kawi-corpus", en: "kawi-corpus dataset" },
      href: "https://huggingface.co/datasets/KawiLM/kawi-corpus",
      description: { id: "Kumpulan data pretraining yang dipublikasikan.", en: "The published pretraining dataset." },
    },
    {
      label: { id: "Baseline Kawi-20M", en: "Kawi-20M baseline" },
      href: "https://huggingface.co/KawiLM/kawi-20m-ckpt-a0",
      description: { id: "Checkpoint baseline publik 21,7 juta parameter, bukan model 100M.", en: "Public 21.7M-parameter baseline checkpoint, not the 100M model." },
    },
    {
      label: { id: "Kawi tiny · validasi pipeline", en: "Kawi tiny · pipeline validation" },
      href: "https://huggingface.co/KawiLM/kawi-tiny",
      description: { id: "Checkpoint kecil untuk memastikan alur data sampai export bekerja.", en: "A small checkpoint used to verify the data-to-export pipeline." },
    },
  ],
} as const;
