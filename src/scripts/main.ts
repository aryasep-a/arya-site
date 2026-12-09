// v4.1 — client behavior: loader, nav, cursor, reveal, command palette, case toggle, github activity
// Language: English default (i18n auto removed by owner decision 2026-12-09)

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

/* ---------- reveal ---------- */
function initReveal(): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEls = document.querySelectorAll('.hero .fade');
  const reveals = document.querySelectorAll('.reveal, .stagger');
  if (reduced) {
    document.querySelectorAll('.reveal, .stagger, .stagger > *').forEach((el) => el.classList.add('in'));
    heroEls.forEach((el) => el.classList.add('in'));
    return;
  }
  requestAnimationFrame(() => heroEls.forEach((el) => el.classList.add('in')));
  // stagger delay per child
  document.querySelectorAll('.stagger').forEach((group) => {
    [...group.children].forEach((child, i) => {
      (child as HTMLElement).style.transitionDelay = `${Math.min(i * 70, 560)}ms`;
    });
  });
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

/* ---------- particles: drifting dots + connecting lines, canvas ---------- */
function initParticles(): void {
  const canvas = document.getElementById('particles') as HTMLCanvasElement | null;
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, raf = 0, running = true;
  const DPR = Math.min(devicePixelRatio || 1, 2);
  type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };
  let parts: P[] = [];

  function resize(): void {
    w = innerWidth; h = innerHeight;
    canvas!.width = w * DPR; canvas!.height = h * DPR;
    canvas!.style.width = w + 'px'; canvas!.style.height = h + 'px';
    ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(Math.round((w * h) / 26000), 90);
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.6, a: Math.random() * 0.35 + 0.12,
    }));
  }

  function step(): void {
    if (!running) return;
    ctx!.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
      ctx!.beginPath();
      ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx!.fillStyle = `rgba(230,230,225,${p.a})`;
      ctx!.fill();
    }
    // garis penghubung halus antar partikel yang berdekatan
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const a = parts[i], b = parts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          ctx!.strokeStyle = `rgba(230,230,225,${0.055 * (1 - d2 / (140 * 140))})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
        }
      }
    }
    raf = requestAnimationFrame(step);
  }

  resize();
  addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(raf); running = false; }
    else if (!running) { running = true; step(); }
  });
  step();
}

/* ---------- custom cursor (visual only on fine pointers; CSS hides on touch) ---------- */
function initCursor(): void {
  const dot = document.getElementById('cursor-dot');
  if (!dot) return;
  document.addEventListener('mousemove', (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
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

/* ---------- command palette (Ctrl/Cmd+K) ---------- */
function initPalette(): void {
  const palette = document.getElementById('palette');
  const input = document.getElementById('palette-input') as HTMLInputElement | null;
  const list = document.getElementById('palette-list');
  const hint = document.getElementById('palette-hint');
  if (!palette || !input || !list) return;

  const items = [
    { label: 'Work', hint: 'section', act: () => go('#work') },
    { label: 'About', hint: 'section', act: () => go('#about') },
    { label: 'Skills & Technology', hint: 'section', act: () => go('#skills') },
    { label: 'Experience & Journey', hint: 'section', act: () => go('#journey') },
    { label: 'Contact', hint: 'section', act: () => go('#contact') },
    { label: 'Kawi — case study', hint: 'work', act: () => { go('#work'); setTimeout(openCase, 600); } },
    { label: 'GitHub profile', hint: 'link', act: () => window.open('https://github.com/aryasep-a', '_blank') },
    { label: 'Hugging Face — KawiLM', hint: 'link', act: () => window.open('https://huggingface.co/KawiLM', '_blank') },
    { label: 'Telegram', hint: 'contact', act: () => window.open('https://t.me/aryaseptian', '_blank') },
    { label: 'Email', hint: 'contact', act: () => { location.href = 'mailto:aryasep.anggara@gmail.com'; } },
  ];
  function go(sel: string): void {
    document.querySelector(sel)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function openCase(): void {
    const btn = document.getElementById('case-toggle');
    const panel = document.getElementById('case-kawi');
    if (btn && panel && panel.hasAttribute('hidden')) btn.click();
  }

  let sel = 0;
  let filtered = items;
  function render(): void {
    list!.innerHTML = '';
    filtered.forEach((it, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span>${it.label}</span><small>${it.hint}</small>`;
      if (i === sel) b.classList.add('sel');
      b.addEventListener('click', () => { close(); it.act(); });
      list!.appendChild(b);
    });
  }
  function open(): void {
    palette!.classList.add('open');
    input!.value = '';
    filtered = items; sel = 0; render();
    input!.focus();
  }
  function close(): void {
    palette!.classList.remove('open');
  }
  function applyFilter(): void {
    const q = input!.value.toLowerCase().trim();
    filtered = q ? items.filter((it) => it.label.toLowerCase().includes(q) || it.hint.includes(q)) : items;
    sel = 0; render();
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette!.classList.contains('open') ? close() : open();
    } else if (palette!.classList.contains('open')) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, filtered.length - 1); render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
      else if (e.key === 'Enter' && filtered[sel]) { e.preventDefault(); close(); filtered[sel].act(); }
    }
  });
  input.addEventListener('input', applyFilter);
  palette.addEventListener('click', (e) => { if (e.target === palette) close(); });
  hint?.addEventListener('click', open);
}

/* ---------- github activity: heatmap (jogruber) + recent events ---------- */
function initGhActivity(): void {
  const totalEl = document.getElementById('gh-total');
  const cal = document.getElementById('gh-cal');
  const monthsEl = document.getElementById('gh-months');
  const acts = document.getElementById('gh-acts');
  if (!totalEl || !cal || !monthsEl || !acts) return;

  // 1) contribution heatmap via /api/contrib (GraphQL GitHub, edge-cached 1h)
  fetch('/api/contrib')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('cal ' + r.status))))
    .then((data: any) => {
      const days: { date: string; count: number; level: number }[] = data?.days ?? [];
      if (!days.length) throw new Error('empty');
      totalEl!.innerHTML = `<b>${data.total ?? '…'}</b> contributions in the last year`;
      // kolom per minggu (7 hari), mulai hari Minggu sesuai data API
      const cols: typeof days[] = [];
      for (let i = 0; i < days.length; i += 7) cols.push(days.slice(i, i + 7));
      cal!.innerHTML = cols
        .map((col) => `<div class="col">${col
          .map((d) => `<span class="cell" data-l="${d.level}" title="${d.date}: ${d.count} contributions"></span>`)
          .join('')}</div>`)
        .join('');
      // label bulan di atas kolom pertama tiap bulan
      let mh = '';
      let lastM = -1;
      for (let c = 0; c < cols.length; c++) {
        const d = cols[c][0]?.date ?? '';
        const m = new Date(d + 'T00:00:00').getMonth();
        if (d && m !== lastM) {
          mh += `<span style="margin-left:${c * 13}px">${new Date(d + 'T00:00:00').toLocaleString('en-US', { month: 'short' })}</span>`;
          lastM = m;
        } else if (!mh) mh = '<span></span>';
      }
      monthsEl!.innerHTML = mh;
    })
    .catch(() => { totalEl!.textContent = 'Contribution calendar unavailable right now.'; });

  // 2) recent activity
  fetch('https://api.github.com/users/aryasep-a/events/public?per_page=6')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((events: any[]) => {
      if (!Array.isArray(events) || !events.length) { acts!.innerHTML = '<div class="gh-err">No recent public activity.</div>'; return; }
      const icon = (t: string) => ({ PushEvent: '↑', CreateEvent: '+', WatchEvent: '★', ForkEvent: '⑂', PullRequestEvent: '⇄', IssuesEvent: '!' }[t] ?? '•');
      const label = (t: string) => ({ PushEvent: 'Pushed to', CreateEvent: 'Created', WatchEvent: 'Starred', ForkEvent: 'Forked', PullRequestEvent: 'Pull request', IssuesEvent: 'Issue' }[t] ?? t);
      const fmtDate = (s: string) => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      acts!.innerHTML = events.map((e) => {
        const repo = (e.repo?.name || '').replace('aryasep-a/', '');
        const commits = e.type === 'PushEvent' && e.payload?.commits ? ` <b>· ${e.payload.commits.length} commit${e.payload.commits.length > 1 ? 's' : ''}</b>` : '';
        const branch = e.type === 'PushEvent' && e.payload?.ref ? e.payload.ref.replace('refs/heads/', '') : '';
        return `<div class="gh-act">
          <span class="ico" aria-hidden="true">${icon(e.type)}</span>
          <span>${label(e.type)} <a class="repo" href="https://github.com/${e.repo?.name}" target="_blank" rel="noopener noreferrer">${repo}</a>${branch ? ` <b>· ${branch}</b>` : ''}${commits}</span>
          <time>${fmtDate(e.created_at)}</time>
        </div>`;
      }).join('');
    })
    .catch(() => { acts!.innerHTML = '<div class="gh-err">GitHub is rate-limiting — try again later.</div>'; });
}

function initAll(): void {
  initLoader();
  initNav();
  initReveal();
  initParticles();
  initCursor();
  initCase();
  initPalette();
  initGhActivity();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
