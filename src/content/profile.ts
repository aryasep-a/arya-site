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
        id: "Saya mulai mengembangkan Kawi, eksperimen AI yang menjadi fokus belajar dan eksplorasi saya saat ini. Proyek ini mempertemukan minat saya pada software, riset mandiri, dan teknologi bahasa.",
        en: "I began developing Kawi, an AI experiment that has become my current learning and exploration focus. It brings together my interests in software, independent research, and language technology.",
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
        id: "Saat ini saya mengembangkan Kawi, proyek eksperimen AI yang mendorong saya belajar lebih jauh. Penjelasan, data, dan progres teknisnya saya dokumentasikan terpisah di halaman proyek.",
        en: "I’m currently developing Kawi, an AI experiment that pushes me to keep learning. Its technical explanation, data and progress are documented separately on the project page.",
      },
      tags: ["Python", "PyTorch", "Transformers", "BPE", "ONNX"],
      historical: false,
    },
  ],
  currentFocus: {
    title: { id: "Fokus saya sekarang", en: "What I’m focused on now" },
    body: {
      id: "Saya sedang mengembangkan Kawi, eksperimen AI yang menjadi ruang belajar dan eksplorasi utama saya saat ini. Saya mendokumentasikan detail teknis dan perkembangannya di halaman proyek tersendiri.",
      en: "I’m currently developing Kawi, an AI experiment that serves as my main space for learning and exploration. Its technical details and progress live on a dedicated project page.",
    },
    link: { id: "Lihat proyek Kawi", en: "Explore the Kawi project" },
  },
} as const;
