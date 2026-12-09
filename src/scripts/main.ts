// v5.2 — client behavior: nav, reveal, command palette, case toggle, project filters.
// Hero is pure CSS + a light JS parallax (three.js/WebGL removed by owner decision).
// Removed (owner decision, audit-driven): loader splash, canvas particles, blob bg, custom cursor.
// Language: English only (i18n auto removed by owner decision 2026-12-09).

/* ---------- mobile nav: Escape, outside click, focus return ---------- */
function initNav(): void {
  const burger = document.getElementById('nav-burger');
  const links = document.getElementById('nav-links');
  if (!burger || !links) return;
  const setOpen = (open: boolean, viaKeyboard = false): void => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    if (open && viaKeyboard) (links.querySelector('a') as HTMLElement | null)?.focus();
    else if (!open) burger.focus();
  };
  burger.addEventListener('click', (e) => {
    setOpen(!links.classList.contains('open'), e.detail === 0);
  });
  links.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).tagName === 'A') {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('open')) setOpen(false);
  });
  document.addEventListener('click', (e) => {
    if (links.classList.contains('open') && !links.contains(e.target as Node) && e.target !== burger) {
      links.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ---------- reveal (only when JS is active — html.js set by /boot.js) ---------- */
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

  // label hint: Cmd di Mac, Ctrl di lainnya
  const kbd = hint?.querySelector('kbd');
  if (kbd && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) kbd.textContent = '⌘';

  const items = [
    { label: 'About', hint: 'section', act: () => go('#about') },
    { label: 'Work', hint: 'section', act: () => go('#work') },
    { label: 'Stack & Now', hint: 'section', act: () => go('#skills') },
    { label: 'Experience & Journey', hint: 'section', act: () => go('#journey') },
    { label: 'Contact', hint: 'section', act: () => go('#contact') },
    { label: 'Kawi — case study', hint: 'work', act: () => { go('#work'); setTimeout(openCase, 700); } },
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
  let lastFocus: HTMLElement | null = null;
  function render(): void {
    list!.textContent = '';
    filtered.forEach((it, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = it.label;
      const tag = document.createElement('small');
      tag.textContent = it.hint;
      b.appendChild(tag);
      if (i === sel) b.classList.add('sel');
      b.addEventListener('click', () => { close(); it.act(); });
      list!.appendChild(b);
    });
  }
  function open(): void {
    lastFocus = document.activeElement as HTMLElement | null;
    palette!.classList.add('open');
    input!.value = '';
    filtered = items; sel = 0; render();
    input!.focus();
  }
  function close(): void {
    palette!.classList.remove('open');
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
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
      else if (e.key === 'Tab') e.preventDefault();
      else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, filtered.length - 1); render(); scrollSel(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); scrollSel(); }
      else if (e.key === 'Enter' && filtered[sel]) { e.preventDefault(); close(); filtered[sel].act(); }
    }
  });
  function scrollSel(): void {
    (list!.children[sel] as HTMLElement | undefined)?.scrollIntoView({ block: 'nearest' });
  }
  input.addEventListener('input', applyFilter);
  palette.addEventListener('click', (e) => { if (e.target === palette) close(); });
  hint?.addEventListener('click', open);
}

/* ---------- github activity: heatmap (/api/contrib) + recent events (DOM API, no innerHTML) ---------- */
function initGhActivity(): void {
  const totalEl = document.getElementById('gh-total');
  const sumEl = document.getElementById('gh-sum');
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
      const b = document.createElement('b');
      b.textContent = String(data.total ?? '…');
      totalEl!.textContent = ' contributions in the last year';
      totalEl!.prepend(b);
      if (sumEl && data.last) {
        sumEl.textContent = `Last active ${new Date(data.last.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} — ${data.last.count} contributions.`;
      }
      // kolom per minggu (7 hari), mulai hari Minggu sesuai data API
      const cols: typeof days[] = [];
      for (let i = 0; i < days.length; i += 7) cols.push(days.slice(i, i + 7));
      for (const col of cols) {
        const cdiv = document.createElement('div');
        cdiv.className = 'col';
        for (const d of col) {
          const s = document.createElement('span');
          s.className = 'cell';
          s.dataset.l = String(d.level);
          s.title = `${d.date}: ${d.count} contributions`;
          cdiv.appendChild(s);
        }
        cal!.appendChild(cdiv);
      }
      cal!.style.width = `${cols.length * 13}px`;
      monthsEl!.style.width = `${cols.length * 13}px`;
      // label bulan: absolute agar tidak kumulatif di flex (bug v4.2)
      let lastM = -1;
      let placed = false;
      for (let c = 0; c < cols.length; c++) {
        const d = cols[c][0]?.date ?? '';
        const m = new Date(d + 'T00:00:00').getMonth();
        if (d && m !== lastM) {
          const sp = document.createElement('span');
          sp.style.left = `${c * 13}px`;
          sp.textContent = new Date(d + 'T00:00:00').toLocaleString('en-US', { month: 'short' });
          monthsEl!.appendChild(sp);
          lastM = m;
          placed = true;
        }
      }
      if (!placed) {
        const sp = document.createElement('span');
        sp.textContent = '';
        monthsEl!.appendChild(sp);
      }
    })
    .catch(() => { totalEl!.textContent = 'Contribution calendar unavailable right now.'; });

  // 2) recent activity — 4 terbaru saja (section digabung dengan skills)
  fetch('https://api.github.com/users/aryasep-a/events/public?per_page=4')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((events: any[]) => {
      if (!Array.isArray(events) || !events.length) { setErr('No recent public activity.'); return; }
      const icon = (t: string) => ({ PushEvent: '↑', CreateEvent: '+', WatchEvent: '★', ForkEvent: '⑂', PullRequestEvent: '⇄', IssuesEvent: '!' }[t] ?? '•');
      const label = (t: string) => ({ PushEvent: 'Pushed to', CreateEvent: 'Created', WatchEvent: 'Starred', ForkEvent: 'Forked', PullRequestEvent: 'Pull request', IssuesEvent: 'Issue' }[t] ?? t);
      const fmtDate = (s: string) => new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      acts!.textContent = '';
      for (const e of events) {
        const row = document.createElement('div');
        row.className = 'gh-act';
        const ico = document.createElement('span');
        ico.className = 'ico';
        ico.setAttribute('aria-hidden', 'true');
        ico.textContent = icon(e.type) as string;
        const mid = document.createElement('span');
        mid.append(`${label(e.type)} `);
        const repoName = e.repo?.name || '';
        if (repoName && /^[\w.-]+\/[\w.-]+$/.test(repoName)) {
          const a = document.createElement('a');
          a.className = 'repo';
          a.href = `https://github.com/${repoName}`;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = repoName.replace('aryasep-a/', '');
          mid.appendChild(a);
        } else {
          mid.append(repoName.replace('aryasep-a/', ''));
        }
        const branch = e.type === 'PushEvent' && typeof e.payload?.ref === 'string' ? e.payload.ref.replace('refs/heads/', '') : '';
        if (branch) {
          const bb = document.createElement('b');
          bb.textContent = ` · ${branch}`;
          mid.appendChild(bb);
        }
        const time = document.createElement('time');
        time.textContent = fmtDate(e.created_at);
        row.append(ico, mid, time);
        acts!.appendChild(row);
      }
    })
    .catch(() => setErr('Recent activity is unavailable right now.'));

  function setErr(msg: string): void {
    acts!.textContent = '';
    const d = document.createElement('div');
    d.className = 'gh-err';
    d.textContent = msg;
    acts!.appendChild(d);
  }
}

/* ---------- project filter chips ---------- */
function initFilters(): void {
  const chips = document.querySelectorAll<HTMLButtonElement>('.filter-chips button');
  const cards = document.querySelectorAll<HTMLElement>('.proj-card');
  if (!chips.length || !cards.length) return;
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('sel', c === chip));
      const f = chip.dataset.filter;
      cards.forEach((card) => { card.hidden = f !== 'all' && card.dataset.cat !== f; });
    });
  });
}

function initAll(): void {
  initNav();
  initReveal();
  initCase();
  initFilters();
  initPalette();
  initGhActivity();
  const mark = document.getElementById('hero-mark');
  if (mark) {
    // micro-interaction only: gentle pointer parallax, gated on fine pointers in CSS
    window.addEventListener('pointermove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      mark.style.transform = `translate(${x}px, ${y}px)`;
    }, { passive: true });
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
