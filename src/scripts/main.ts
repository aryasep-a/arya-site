// v4 — client behavior: loader, nav, cursor, reveal, i18n, case toggle, github activity

/* ---------- loading state ---------- */
function initLoader(): void {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const done = () => loader.classList.add('done');
  if (document.readyState === 'complete') done();
  else window.addEventListener('load', done, { once: true });
  setTimeout(done, 2500); // safety net
}

/* ---------- mobile nav ---------- */
function initNav(): void {
  const burger = document.getElementById('nav-burger');
  const links = document.getElementById('nav-links');
  if (!burger || !links) return;
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).tagName === 'A') {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- hero fade + scroll reveal ---------- */
function initReveal(): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEls = document.querySelectorAll('.hero .fade');
  const reveals = document.querySelectorAll('.reveal');
  if (reduced) {
    heroEls.forEach((el) => el.classList.add('in'));
    reveals.forEach((el) => el.classList.add('in'));
    return;
  }
  requestAnimationFrame(() => heroEls.forEach((el) => el.classList.add('in')));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
}

/* ---------- custom cursor (fine pointers) ---------- */
function initCursor(): void {
  const dot = document.getElementById('cursor-dot');
  if (!dot) return;
  let x = -100, y = -100;
  document.addEventListener('mousemove', (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
  }, { passive: true });
  const hoverables = 'a, button, .work-item, .skill-card';
  document.addEventListener('mouseover', (e) => {
    dot.classList.toggle('hover', !!(e.target as HTMLElement).closest(hoverables));
  }, { passive: true });
}

/* ---------- kawi case study toggle ---------- */
function initCase(): void {
  const btn = document.getElementById('case-toggle');
  const panel = document.getElementById('case-kawi');
  if (!btn || !panel) return;
  btn.addEventListener('click', () => {
    const open = panel.hasAttribute('hidden');
    if (open) panel.removeAttribute('hidden'); else panel.setAttribute('hidden', '');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Case study ↑' : 'Case study ↓';
  });
}

/* ---------- auto i18n: bahasa sistem ID → ID, selain itu EN (tanpa toggle) ---------- */
const ID: Record<string, string> = {
  'nav-work': 'Karya', 'nav-about': 'Tentang', 'nav-journey': 'Perjalanan', 'nav-contact': 'Kontak',
  'nav-pill': 'Terbuka untuk kerja',
  'hero-b1': 'website', 'hero-b2': 'roblox tools', 'hero-b3': 'telegram bot',
  'hero-tail': 'Sekarang mendalami pembangunan model AI dari awal.',
  'loc': 'Berbasis di Indonesia',
  'about-k': '01 — Tentang', 'about-t': 'Orang di balik karyanya',
  'about-p1': 'Saya <b>Arya Septian Anggara</b>, indie developer dari Indonesia. Belajar membangun secara otodidak sejak 2020 — HTML, CSS dan JavaScript native dulu, lalu Python untuk bot dan data, Lua untuk tools game, dan sekarang seluruh stack di balik sebuah model AI.',
  'about-p2': 'Saya belajar dengan cara mengirim karya. Setiap skill saya lahir dari proyek nyata yang dipakai orang — bot yang jalan setahun lebih, tools game yang dibeli orang, dan sekarang sebuah LLM yang dibangun dari file kosong. Saya suka mengerjakan hal di mana saya pegang hasilnya dari awal sampai akhir.',
  'about-p3': 'Kalau lo butuh website yang cepat dan benar-benar selesai, bot yang tetap hidup, atau game tools yang terasa pas — itu pekerjaan harian saya. Kerjaan AI adalah obsesi jangka panjangnya.',
  'f-name': 'Nama', 'f-role': 'Peran', 'f-role-v': 'Indie Developer', 'f-based': 'Domisili', 'f-based-v': 'Indonesia',
  'f-since': 'Ngoding sejak', 'f-status': 'Status', 'f-status-v': 'Terbuka untuk kerja', 'f-now': 'Sekarang', 'f-now-v': 'Membangun Kawi',
  'work-k': '02 — Karya', 'work-t': 'Karya terpilih',
  'skill-k': '03 — Skill & Teknologi', 'skill-t': 'Yang benar-benar saya pakai',
  'journey-k': '04 — Pengalaman & Perjalanan', 'journey-t': 'Enam tahun, otodidak',
  'act-k': '05 — Sekarang', 'act-t': 'Langsung dari GitHub',
  'ct-k': '06 — Kontak', 'ct-big': 'Mari membangun sesuatu',
  'ct-p': 'Terbuka untuk kerjaan web, proyek bot, game tools — atau sekadar ngobrol teknis. Balasan tercepat lewat Telegram.',
  'ct-note': 'Bukan cuma nunggu di-hire — selalu terbuka buat membangun sesuatu bareng.',
};
const t0 = 'Case study ↓', t1 = 'Studi kasus ↓', t2 = 'Case study ↑', t3 = 'Studi kasus ↑';
const idLang = /^id\b/i.test(navigator.language || '');
function initI18n(): void {
  if (!idLang) return;
  document.documentElement.lang = 'id';
  for (const el of document.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const v = ID[el.dataset.i18n!];
    if (v) el.innerHTML = v; // statis, dari kamus sendiri
  }
  document.title = 'Arya Septian Anggara — Indie Developer';
  const btn = document.getElementById('case-toggle');
  if (btn) btn.textContent = t1;
}

/* ---------- github activity ---------- */
function initGhActivity(): void {
  const box = document.getElementById('gh-activity');
  if (!box) return;
  fetch('https://api.github.com/users/aryasep-a/events/public?per_page=5')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((events: any[]) => {
      if (!Array.isArray(events) || events.length === 0) {
        box.textContent = idLang ? 'Belum ada aktivitas publik terbaru.' : 'No recent public activity.';
        return;
      }
      const fmt = (e: any) => {
        const repo = (e.repo?.name || '').replace('aryasep-a/', '');
        const d = new Date(e.created_at).toLocaleDateString(idLang ? 'id-ID' : 'en-US', { month: 'short', day: 'numeric' });
        const map = { PushEvent: idLang ? 'push ke' : 'pushed to', CreateEvent: idLang ? 'membuat' : 'created', WatchEvent: '★', ForkEvent: idLang ? 'fork' : 'forked' };
        return `${d} — ${map[e.type as keyof typeof map] ?? e.type} ${repo}`;
      };
      box.innerHTML = events.map((e) => `<div style="padding:8px 0;border-bottom:1px solid var(--line);font-size:13.5px;color:var(--dim)">${fmt(e)}</div>`).join('');
      const last = box.lastElementChild as HTMLElement;
      if (last) last.style.borderBottom = 'none';
      const more = document.createElement('a');
      more.href = 'https://github.com/aryasep-a';
      more.target = '_blank'; more.rel = 'noopener noreferrer';
      more.textContent = idLang ? 'Lihat semua di GitHub ↗' : 'See all on GitHub ↗';
      more.style.cssText = 'display:inline-block;margin-top:12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);text-decoration:none';
      box.appendChild(more);
    })
    .catch(() => {
      box.textContent = idLang ? 'GitHub lagi sibuk — coba lagi nanti.' : 'GitHub is rate-limiting — try again later.';
    });
}

function initAll(): void {
  initLoader();
  initNav();
  initI18n();
  initReveal();
  initCursor();
  initCase();
  initGhActivity();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
