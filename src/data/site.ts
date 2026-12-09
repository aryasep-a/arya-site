// Single source of truth for site content (v3).
// Designed to be swappable with D1 later — same shape, different reader.

export const FACTS = {
  valBpb: '1.1043',
  corpusTokens: '11.73B',
  fertilityPy: '0.2983',
  shards: 12,
  specialTokens: 0,
  lastAudit: '2026-12-07',
} as const;

export interface Experiment {
  id: string;
  change: string;
  valLoss: string;
  id_bpb: string;
  en_bpb: string;
  code_bpb: string;
  git_bpb: string;
  verdict: 'kept' | 'rejected' | 'baseline';
  summary: string;
}

export const EXPERIMENTS: Experiment[] = [
  { id: 'a0', change: 'baseline', valLoss: '2.9755', id_bpb: '1.2767', en_bpb: '1.3478', code_bpb: '0.8238', git_bpb: '1.0064', verdict: 'baseline', summary: 'The reference run every other experiment is measured against.' },
  { id: 'a1', change: 'id 15→10%', valLoss: '2.9623', id_bpb: '1.3092', en_bpb: '1.3324', code_bpb: '0.8234', git_bpb: '1.0050', verdict: 'kept', summary: 'Lowering Indonesian improved overall val loss. The default mix still kept 15% — identity matters, and the cost was measured, not guessed.' },
  { id: 'a2', change: 'id 15→25%', valLoss: '3.0746', id_bpb: '1.2744', en_bpb: '1.4278', code_bpb: '0.8654', git_bpb: '1.0420', verdict: 'rejected', summary: 'The preferred hypothesis — more Indonesian — made everything worse. The curve killed it. Published anyway.' },
  { id: 'a3', change: 'tech 15→25%', valLoss: '2.8965', id_bpb: '1.2519', en_bpb: '1.3631', code_bpb: '0.7926', git_bpb: '0.9737', verdict: 'kept', summary: 'Best run overall: id, code and git all improved, English paid only 0.015. The 100M recipe is built on this mix.' },
  { id: 'a4', change: 'seq 1024→2048', valLoss: '3.0402', id_bpb: '1.3174', en_bpb: '1.3852', code_bpb: '0.8342', git_bpb: '0.9996', verdict: 'rejected', summary: 'Died of CUDA OOM 153 seconds in. Rebuilt with micro-batch 8 + 2× grad accumulation (same token budget), re-run — every source worse and 6% slower. 100M stays at 1024.' },
  { id: 'a5', change: 'FIM 0 vs 0.5', valLoss: '2.9884', id_bpb: '—', en_bpb: '1.3484', code_bpb: '—', git_bpb: '1.0065', verdict: 'kept', summary: 'Fill-in-the-middle at 0.5: no left-to-right regression, so it stays in the recipe.' },
  { id: 'a6', change: 'anneal en70/py30', valLoss: '3.0227', id_bpb: '1.2921', en_bpb: '1.3479', code_bpb: '0.8376', git_bpb: '1.0175', verdict: 'rejected', summary: 'Annealing the final 10% to en/py-only data made every source worse. Rejected, with its numbers recorded.' },
];

export const FINAL_RECIPE = 'a3 mix (tech 25%) · FIM 0.5 · seq 1024 · no annealing';

export interface Project {
  dwg: string;
  name: string;
  desc: string;
  status: { label: string; cls: string };
  links: { label: string; href: string; color?: string }[];
  stack: string;
}

export const PROJECTS: Project[] = [
  {
    dwg: 'DWG 02',
    name: 'Kawi',
    desc: 'A bilingual Indonesian–English language model built from a blank file — no pretrained weights, no distillation, no third-party model APIs. Custom BPE tokenizer, gated corpus, ablation harness, CI-dispatched training on free GPU tiers. Currently: 100M pretraining with the locked recipe.',
    status: { label: 'in development', cls: 'dev' },
    links: [
      { label: 'project sheet', href: '/lab/' },
      { label: 'repo ↗', href: 'https://github.com/aryasep-a/Kawi' },
      { label: 'hugging face ↗', href: 'https://huggingface.co/KawiLM' },
    ],
    stack: 'python · pytorch · github actions · hf',
  },
  {
    dwg: 'DWG 03',
    name: 'kawi-corpus',
    desc: 'The dataset behind Kawi: 12 shards, ~11.73B tokens, measured fertility (py 0.2983), zero special tokens, per-part metadata published — quality gates verifiable from the released data, not promised in a README.',
    status: { label: 'public · 2026', cls: 'pub' },
    links: [{ label: 'dataset ↗', href: 'https://huggingface.co/datasets/KawiLM/kawi-corpus' }],
    stack: 'data · public',
  },
  {
    dwg: 'DWG 04',
    name: 'telegram bots',
    desc: 'Personal bots built with Pyrogram and Telethon — learned by rewriting other people\'s repos line by line, adding features, closing gaps the originals left open. Private use, not published.',
    status: { label: 'private · 2022–23', cls: '' },
    links: [],
    stack: 'python · pyrogram · telethon',
  },
  {
    dwg: 'DWG 05',
    name: 'training infrastructure',
    desc: 'GitHub Actions kernel dispatch, auto-resuming checkpoints, per-experiment checkpoint repos, ablation fairness controls, DDP smoke tests behind CI — the machinery that runs every Kawi experiment.',
    status: { label: 'tooling · 2026', cls: '' },
    links: [{ label: 'repo ↗', href: 'https://github.com/aryasep-a/Kawi' }],
    stack: 'github actions · python',
  },
  {
    dwg: 'DWG 06',
    name: 'arya-site',
    desc: 'This site: Astro, static-first, terminal noir. Every entry states its real status; every number on it was measured, not claimed. Editable from a Discord bot — the site is a live system, not a brochure.',
    status: { label: 'live · 2026', cls: 'pub' },
    links: [{ label: 'repo ↗', href: 'https://github.com/aryasep-a/arya-site' }],
    stack: 'astro · typescript · cloudflare d1 · discord bot',
  },
];

export const FAILURES = [
  'The first smoke-test model (kawi-tiny) scored 0.0 on HumanEval and MBPP. Expected at 720k training tokens — but it is the honest number, so it stays public.',
  'Early site versions shipped real bugs: an invisible hero heading, a font that rendered Javanese script as boxes, a mobile navbar that force-fit everything into one frame. Each was caught after deploy, not before.',
  'Ablation a2 (25% Indonesian) made the model worse overall — the curve killed the preferred hypothesis, and that is why the default mix kept 15%.',
  'The first demo deployment failed four different ways (404, 500, invocation failure) before a WSGI wrapper made it run. The debugging notes are kept, not deleted.',
  'The seq-2048 gate (a4) died of CUDA OOM 153 seconds in. Fixed by cutting micro-batch to 8 and doubling grad accumulation — same token budget, unchanged experiment.',
  'The annealing experiment (a6) made the model worse — final val loss 3.0227 vs baseline 2.9755. Rejected, with its numbers recorded.',
];

export const TIMELINE = [
  { year: '2020', title: 'HTML & CSS', text: 'Built simple landing pages — first contact with how the web is actually put together.' },
  { year: '2021', title: 'Practice-first JavaScript', text: 'Rewrote other people\'s code line by line, understood every part, rebuilt sites until they looked genuinely different.' },
  { year: '2022–23', title: 'Python & bots', text: 'Built my own Telegram bots with Pyrogram and Telethon; rewrote other people\'s bot repos and closed gaps the originals left open.' },
  { year: '2023', title: 'Golang & bot platforms', text: 'Picked up Go and kept building bots across Telegram, Discord and WhatsApp — a thread that runs from 2023 straight through 2026.' },
  { year: '2024–25', title: 'Databases, servers, game engines', text: 'Went deeper on Python, VPS/hosting and cloud — especially PostgreSQL and MongoDB. Also spent 2024–25 on Godot and Luau scripting in Roblox.' },
  { year: '2025', title: 'Learning AI — before touching it', text: 'Studied what AI actually is: how models train, what tokens and loss mean. Theory only, deliberately.' },
  { year: '2026–now', title: 'Kawi', text: 'Switched to the technical side: building my own AI model from a blank file — custom tokenizer, gated corpus, free-GPU training. Still in pretraining, stated plainly.' },
];

export const CONTACTS = [
  { k: 'Telegram — fastest reply', v: 't.me/aryaseptian', href: 'https://t.me/aryaseptian' },
  { k: 'Email (via GitHub Issues)', v: 'github.com/aryasep-a/Kawi/issues', href: 'https://github.com/aryasep-a/Kawi/issues' },
  { k: 'Instagram', v: '@aryasptn.a', href: 'https://instagram.com/aryasptn.a' },
  { k: 'GitHub', v: 'github.com/aryasep-a', href: 'https://github.com/aryasep-a' },
];
