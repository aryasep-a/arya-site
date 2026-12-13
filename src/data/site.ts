// Data terverifikasi — semua link dicek langsung (HF API / GitHub API / curl 200).
// Jangan tambah klaim/fakta baru tanpa verifikasi.

export interface Project {
  key: string;
  no: string;
  name: string;
  cat: string;        // untuk filter
  catLabelKey: string;
  active: boolean;
  descKey: string;
  href: string;       // link bukti eksternal
  detail?: string;    // halaman detail internal
}

export const projects: Project[] = [
  {
    key: 'kawi', no: '01', name: 'Kawi', cat: 'ai', catLabelKey: 'cat.ai',
    active: true,
    descKey: 'work.kawi.desc',
    href: 'https://huggingface.co/KawiLM/kawi-tiny',
    detail: '/kawi',
  },
  {
    key: 'corpus', no: '02', name: 'kawi-corpus', cat: 'ai', catLabelKey: 'cat.data',
    active: true,
    descKey: 'work.corpus.desc',
    href: 'https://huggingface.co/datasets/KawiLM/kawi-corpus',
  },
  {
    key: 'site', no: '03', name: 'Portfolio Website', cat: 'web', catLabelKey: 'cat.web',
    active: false,
    descKey: 'work.site.desc',
    href: 'https://github.com/aryasep-a/arya-site',
  },
  {
    key: 'more', no: '04', name: 'GitHub', cat: 'other', catLabelKey: 'cat.other',
    active: false,
    descKey: 'work.more.desc',
    href: 'https://github.com/aryasep-a',
  },
];

export interface SkillRow {
  key: string;
  no: string;
  titleKey: string;
  descKey: string;
  proof: string; // bukti singkat, bahasa netral (nama proyek, bukan klaim baru)
}

export const skills: SkillRow[] = [
  { key: 'web',  no: '01', titleKey: 'skills.web.t',  descKey: 'skills.web.d',  proof: 'aryaseptian.my.id' },
  { key: 'bot',  no: '02', titleKey: 'skills.bot.t',  descKey: 'skills.bot.d',  proof: 'Telegram · Python · MongoDB' },
  { key: 'game', no: '03', titleKey: 'skills.game.t', descKey: 'skills.game.d', proof: 'Roblox · Lua · sold' },
  { key: 'ai',   no: '04', titleKey: 'skills.ai.t',   descKey: 'skills.ai.d',   proof: 'KawiLM/kawi-tiny' },
];

export const journey = [
  { year: '2020', titleKey: 'journey.2020.t', bodyKey: 'journey.2020.b', hl: false },
  { year: '2023', titleKey: 'journey.2023.t', bodyKey: 'journey.2023.b', hl: false },
  { year: '2023–2024', titleKey: 'journey.2024.t', bodyKey: 'journey.2024.b', hl: false },
  { year: '2025', titleKey: 'journey.2025.t', bodyKey: 'journey.2025.b', hl: false },
  { year: '2026', titleKey: 'journey.2026.t', bodyKey: 'journey.2026.b', hl: true },
];

export const kawiSnapshot = [
  { num: '100M', numOf: '', labelKey: 'kawi.s.params' },
  { num: '8,406', numOf: '/10,000', labelKey: 'kawi.s.step' },
  { num: '4.41B', numOf: '/5.24B', labelKey: 'kawi.s.tokens' },
  { num: '2.3231', numOf: '', labelKey: 'kawi.s.val' },
  { num: '0.0', numOf: '', labelKey: 'kawi.s.v.he', honest: true },
  { num: '11.67B', numOf: '', labelKey: 'kawi.s.v.corpus' },
];

export const kawiTimeline = [
  { time: '2025', titleKey: 'kawi.t1.t', bodyKey: 'kawi.t1.b', hl: false },
  { time: '2026', titleKey: 'kawi.t2.t', bodyKey: 'kawi.t2.b', hl: false },
  { time: '2026', titleKey: 'kawi.t3.t', bodyKey: 'kawi.t3.b', hl: false },
  { time: 'Nov 2026', titleKey: 'kawi.t4.t', bodyKey: 'kawi.t4.b', hl: false },
  { time: '14 Des 2026', titleKey: 'kawi.t5.t', bodyKey: 'kawi.t5.b', hl: true },
];

export const contacts = [
  { name: 'Email', href: 'mailto:aryasep.anggara@gmail.com', icon: 'mail' },
  { name: 'Telegram', href: 'https://t.me/aryaseptian', icon: 'tg' },
  { name: 'GitHub', href: 'https://github.com/aryasep-a', icon: 'gh' },
  { name: 'Instagram', href: 'https://instagram.com/aryasptn.a', icon: 'ig' },
  { name: 'X / Twitter', href: 'https://x.com/aryaanggara0', icon: 'x' },
  { name: 'Discord', href: 'https://discord.com/users/1577937702148513914', icon: 'dc' },
];
