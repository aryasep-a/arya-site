// Accessible navigation, language switch, and progressive reveals.
import { initI18n } from '../data/i18n';

function initNav(): void {
  const burger = document.getElementById('nav-burger') as HTMLButtonElement | null;
  const nav = document.getElementById('nav-links');
  if (!burger || !nav) return;
  const mobile = window.matchMedia('(max-width: 680px)');
  const menuLinks = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'));

  const setOpen = (open: boolean, restoreFocus = false): void => {
    nav.classList.toggle('open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    nav.setAttribute('aria-hidden', String(mobile.matches && !open));
    document.body.classList.toggle('nav-open', mobile.matches && open);
    if (open) menuLinks[0]?.focus({ preventScroll: true });
    else if (restoreFocus) burger.focus({ preventScroll: true });
  };

  const syncViewport = (): void => {
    if (!mobile.matches) {
      nav.classList.remove('open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Buka menu');
      nav.removeAttribute('aria-hidden');
      document.body.classList.remove('nav-open');
    } else nav.setAttribute('aria-hidden', String(!nav.classList.contains('open')));
  };

  burger.addEventListener('click', () => {
    if (mobile.matches) setOpen(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!mobile.matches || !nav.classList.contains('open')) return;
    if (event.target instanceof Node && !nav.contains(event.target) && !burger.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (!mobile.matches || !nav.classList.contains('open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable: HTMLElement[] = [burger, ...menuLinks];
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
  mobile.addEventListener('change', syncViewport);
  syncViewport();
}

function initReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroEls = document.querySelectorAll('.hero .fade');
  const reveals = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
    heroEls.forEach((el) => el.classList.add('in'));
    return;
  }
  requestAnimationFrame(() => heroEls.forEach((el) => el.classList.add('in')));
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        (entry.target as HTMLElement).classList.add('in');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  reveals.forEach((el) => io.observe(el));
}

function initAll(): void { initI18n(); initNav(); initReveal(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();
