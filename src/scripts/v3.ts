// v3 scripts: boot typewriter, decode-on-hover, guest shell, ticker, uptime, nav.
// All animations skip to final state under prefers-reduced-motion.

const $id = (id: string) => document.getElementById(id);

// ---- mobile nav ----
function initNav(): void {
  const toggle = $id('nav-toggle');
  const menu = $id('mobile-nav');
  if (!toggle || !menu) return;
  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

// ---- headline typewriter (data-type attr: | splits hl/ghost segments) ----
function initBoot(): void {
  const el = $id('headline');
  if (!el) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const segs = (el.dataset.type || '').split('|'); // seg 0 plain, 1 hl, 2 ghost, cycles
  const text = segs.join('');
  let i = 0;
  const paint = (): void => {
    let out = '', mode = 0, consumed = 0;
    for (const seg of segs) {
      const take = Math.max(0, Math.min(seg.length, i - consumed));
      let s = seg.slice(0, take);
      if (mode === 1) s = `<span class="hl">${s}</span>`;
      else if (mode === 2) s = `<span class="ghost">${s}</span>`;
      out += s;
      consumed += seg.length;
      mode = (mode + 1) % 3;
      if (i <= consumed) break;
    }
    el.innerHTML = out + '<span class="cursor"></span>';
  };
  paint();
  const bootLog = document.querySelectorAll<HTMLElement>('.bootlog > div');
  const showBoot = (): void => {
    bootLog.forEach((r, k) =>
      rm ? r.classList.add('show') : setTimeout(() => r.classList.add('show'), 140 * (k + 1))
    );
  };
  if (rm) { i = text.length; paint(); showBoot(); return; }
  const t = setInterval(() => {
    i++; paint();
    if (i >= text.length) { clearInterval(t); showBoot(); }
  }, 30);
}

// ---- decode scramble on hover ----
function initDecode(): void {
  const d = document.querySelector<HTMLElement>('.decode');
  if (!d) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealed = false;
  // bind on the row: the span can wrap across lines, so its bounding-box
  // center can fall between lines and miss hit-testing
  const host = d.closest('.logbox > div') || d;
  host.addEventListener('mouseenter', () => {
    if (revealed) return;
    const target = d.dataset.reveal || '';
    if (rm) { d.textContent = target; d.classList.add('revealed'); revealed = true; return; }
    revealed = true;
    const steps = 14; let n = 0;
    const t = setInterval(() => {
      n++;
      d.textContent = target.split('').map((c, k) => (k < (target.length * n) / steps ? c : c === ' ' ? ' ' : '█')).join('');
      if (n >= steps) { clearInterval(t); d.textContent = target; d.classList.add('revealed'); }
    }, 40);
  });
}

// ---- uptime counter (session) ----
function initUptime(): void {
  const el = $id('up');
  if (!el) return;
  const t0 = Date.now();
  const pad = (n: number) => String(n).padStart(2, '0');
  setInterval(() => {
    const s = Math.floor((Date.now() - t0) / 1000);
    el.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
  }, 1000);
}

// ---- guest shell ----
interface ShellInit { outId?: string; inId?: string; cmds?: Record<string, string>; }

function initShell(init: ShellInit = {}): void {
  const tin = $id(init.inId || 'tin') as HTMLInputElement | null;
  const tout = $id(init.outId || 'tout');
  if (!tin || !tout) return;
  const cmds: Record<string, string> = init.cmds || {
    help: 'available: help, whoami, ls, status, kawi, uptime, clear — read-only, like everything else here.',
    whoami: 'guest. the owner is arya — independent engineer, builder of kawi.',
    ls: 'work/  lab/  about/  contact/ — nothing hidden. the classified line above stays classified until you hover it.',
    status: 'in development. every number on this page was measured, not claimed. last audit: 2026-12-07.',
    kawi: 'a bilingual LLM built from a blank file. no pretrained weights, no APIs. the demo was removed — the honest reason: a 20M model guesses, it doesn\'t answer.',
    uptime: 'the site has been up since 2020. your session: see the counter above — yes, it is counting you.',
  };
  tin.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const v = tin.value.trim().toLowerCase();
    tin.value = '';
    const line = document.createElement('div');
    line.innerHTML = `<span style="color:var(--dim-2)">$</span> ${v.replace(/[<>&]/g, '')}`;
    tout.appendChild(line);
    if (v === 'clear') { tout.innerHTML = ''; return; }
    const r = document.createElement('div');
    r.textContent = cmds[v] || 'command not found — try help.';
    tout.appendChild(r);
    tout.scrollTop = tout.scrollHeight;
  });
}

// ---- theme loader (KV via worker, live swap; anti-FOUC: CSS + build-time data-theme) ----
const THEMES = ['noir', 'archival', 'blueprint', 'toybox', 'cartoon'];

function initTheme(): void {
  const worker = 'https://arya-theme-worker.openfloop.workers.dev/theme';
  fetch(worker)
    .then((r) => (r.ok ? r.json() : null))
    .then((t) => {
      if (!t) return;
      // full theme switch (colors/fonts/decoration)
      if (t.theme && THEMES.includes(t.theme)) {
        document.documentElement.dataset.theme = t.theme;
      }
      // optional per-color overrides on top
      if (!t.colors) return;
      const s = document.documentElement.style;
      const map: Record<string, string> = {
        bg: '--bg', bg2: '--bg-2', bg3: '--bg-3', text: '--text', text2: '--text-2',
        dim: '--dim', lime: '--lime', amber: '--amber', red: '--red', cyan: '--cyan',
        violet: '--violet', magenta: '--magenta', line: '--line', line2: '--line-2',
      };
      for (const [k, v] of Object.entries(t.colors)) {
        if (map[k] && typeof v === 'string' && /^#[0-9A-Fa-f]{3,8}$/.test(v)) s.setProperty(map[k], v);
      }
    })
    .catch(() => {});
}

function initAll(): void {
  initNav();
  initBoot();
  initDecode();
  initUptime();
  initShell();
  initTheme();
}
export { initAll };
