// Client entry: Lenis smooth scroll + GSAP/ScrollTrigger animations.
// All effects degrade to static rendering under prefers-reduced-motion.
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) document.documentElement.classList.add('no-anim');

// --- Lenis smooth scroll (v1.3 autoRaf) ---
const lenis = new Lenis({ autoRaf: true, duration: 1.1 });
lenis.on('scroll', ScrollTrigger.update);
if (!reduced) {
  // keep in-page anchors working through Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -60 });
        history.replaceState(null, '', id);
      }
    });
  });
}

// --- Hero title: reveal per word on scroll into view ---
const title = document.getElementById('hero-title');
if (title && !reduced) {
  // split leading text nodes into word spans, keep the cursor span intact
  const nodes = Array.from(title.childNodes);
  const words: Element[] = [];
  nodes.forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const parts = (node.textContent || '').split(/\s+/).filter(Boolean);
    const frag = document.createDocumentFragment();
    parts.forEach((w) => {
      const span = document.createElement('span');
      span.className = 'w';
      span.textContent = w;
      frag.appendChild(span);
      frag.appendChild(document.createTextNode(' '));
      words.push(span);
    });
    title.replaceChild(frag, node);
  });
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(words, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.07,
    scrollTrigger: { trigger: title, start: 'top 85%', once: true },
  });
} else if (title) {
  // static fallback: make words visible without JS animation
  document.documentElement.classList.add('no-anim');
}

// --- Cards & timeline: entrance animations ---
gsap.registerPlugin(ScrollTrigger);
if (!reduced) {
  gsap.utils.toArray<HTMLElement>('.card, .tl li, .stat, .contact-grid a').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.65,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
}

// --- JKT clock ---
function tick() {
  const el = document.getElementById('clock');
  if (!el) return;
  try {
    el.textContent = 'JKT ' + new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }).format(new Date());
  } catch { /* keep placeholder */ }
}
tick();
setInterval(tick, 15000);

// --- Live status: GitHub APIs, graceful degradation ---
(async () => {
  const note = document.getElementById('live-note');
  let ok = false;
  try {
    const r = await fetch('https://api.github.com/repos/aryasep-a/kawi', { headers: { Accept: 'application/vnd.github+json' } });
    if (r.ok) {
      const d = await r.json();
      const stars = document.getElementById('s-stars');
      if (stars && typeof d.stargazers_count === 'number') stars.textContent = String(d.stargazers_count);
      ok = true;
      const rr = await fetch('https://api.github.com/repos/aryasep-a/kawi/actions/runs?per_page=1', { headers: { Accept: 'application/vnd.github+json' } });
      if (rr.ok) {
        const j = await rr.json();
        const run = j.workflow_runs?.[0];
        if (run) {
          const el = document.getElementById('s-ci');
          if (el) {
            const done = run.conclusion === 'success';
            el.textContent = done ? 'green ✓' : run.conclusion || run.status || '—';
            el.style.color = done ? 'var(--green)' : 'var(--amber)';
          }
        }
      }
    }
  } catch { ok = false; }
  if (!ok && note) {
    note.classList.add('stale');
    note.textContent = '● live APIs unreachable or rate-limited right now — showing last known values';
  }
})();

// --- Console ---
const out = document.getElementById('out');
const input = document.getElementById('in') as HTMLInputElement | null;
const history: { role: 'user' | 'assistant'; content: string }[] = [];
let busy = false;

function add(cls: string, who: string, text: string): HTMLElement {
  const d = document.createElement('div');
  d.className = 'msg ' + cls;
  const whoEl = document.createElement('div');
  whoEl.className = 'who';
  whoEl.textContent = who;
  const bodyEl = document.createElement('div');
  bodyEl.className = 'body';
  bodyEl.textContent = text;
  d.append(whoEl, bodyEl);
  out?.appendChild(d);
  out!.scrollTop = out!.scrollHeight;
  return d;
}

async function send() {
  if (!input || busy) return;
  const q = input.value.trim().slice(0, 500);
  if (!q) return;
  input.value = '';
  add('user', 'you', q);
  const pending = add('ai', 'concierge', '…');
  busy = true;
  try {
    const r = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: [...history, { role: 'user', content: q }] }),
    });
    const d = await r.json();
    if (r.ok && d.reply) {
      pending.querySelector('.body')!.textContent = d.reply;
      history.push({ role: 'user', content: q });
      history.push({ role: 'assistant', content: d.reply });
      while (history.length > 12) history.shift();
    } else {
      pending.className = 'msg system';
      pending.querySelector('.body')!.textContent = d.error || 'request failed — try again later';
    }
  } catch {
    pending.className = 'msg system';
    pending.querySelector('.body')!.textContent = 'network error — check your connection';
  } finally {
    busy = false;
  }
}
input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
