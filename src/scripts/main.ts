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

/* ---------- github activity ---------- */
function initGhActivity(): void {
  const box = document.getElementById('gh-activity');
  if (!box) return;
  fetch('https://api.github.com/users/aryasep-a/events/public?per_page=5')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((events: any[]) => {
      if (!Array.isArray(events) || events.length === 0) {
        box.textContent = 'No recent public activity.';
        return;
      }
      const fmt = (e: any) => {
        const repo = (e.repo?.name || '').replace('aryasep-a/', '');
        const d = new Date(e.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const map: Record<string, string> = { PushEvent: 'pushed to', CreateEvent: 'created', WatchEvent: '★', ForkEvent: 'forked' };
        return `${d} — ${map[e.type] ?? e.type} ${repo}`;
      };
      box.innerHTML = events.map((e) => `<div style="padding:8px 0;border-bottom:1px solid var(--line);font-size:13.5px;color:var(--dim)">${fmt(e)}</div>`).join('');
      const last = box.lastElementChild as HTMLElement;
      if (last) last.style.borderBottom = 'none';
      const more = document.createElement('a');
      more.href = 'https://github.com/aryasep-a';
      more.target = '_blank'; more.rel = 'noopener noreferrer';
      more.textContent = 'See all on GitHub ↗';
      more.style.cssText = 'display:inline-block;margin-top:12px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);text-decoration:none';
      box.appendChild(more);
    })
    .catch(() => { box.textContent = 'GitHub is rate-limiting — try again later.'; });
}

function initAll(): void {
  initLoader();
  initNav();
  initReveal();
  initCursor();
  initCase();
  initPalette();
  initGhActivity();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
