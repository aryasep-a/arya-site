// v10 — client behavior: nav, reveal, i18n swap. Sengaja minimal —
// no palette, no filters, no heatmap (owner: minimalis, jangan banyak macam).
import { initI18n } from '../data/i18n';

/* ---------- mobile nav ---------- */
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

/* ---------- reveal ---------- */
function initReveal(): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEls = document.querySelectorAll('.hero .fade');
  const reveals = document.querySelectorAll('.reveal');
  if (reduced) {
    reveals.forEach((el) => el.classList.add('in'));
    heroEls.forEach((el) => el.classList.add('in'));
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
    { rootMargin: '0px 0px -6% 0px' }
  );
  reveals.forEach((el) => io.observe(el));
}

function initAll(): void {
  initI18n();
  initNav();
  initReveal();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
