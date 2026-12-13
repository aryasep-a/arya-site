import { initI18n } from '../data/i18n';

function initNav(): void {
  const trigger = document.getElementById('nav-burger') as HTMLButtonElement | null;
  const dialog = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  const close = document.getElementById('nav-close') as HTMLButtonElement | null;
  if (!trigger || !dialog || !close) return;
  const mobile = window.matchMedia('(max-width: 760px)');
  const sync = (): void => { trigger.hidden = !mobile.matches; if (!mobile.matches && dialog.open) dialog.close(); };
  const open = (): void => {
    if (!mobile.matches || dialog.open) return;
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-label', 'Tutup menu');
    document.body.classList.add('nav-dialog-open');
  };
  const shut = (): void => { if (dialog.open) dialog.close(); };
  trigger.addEventListener('click', () => dialog.open ? shut() : open());
  close.addEventListener('click', shut);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || (event.target instanceof Element && event.target.closest('a'))) shut();
  });
  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', 'Buka menu');
    document.body.classList.remove('nav-dialog-open');
  });
  mobile.addEventListener('change', sync);
  sync();
}
function initReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (reduced || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { (entry.target as HTMLElement).classList.add('in'); observer.unobserve(entry.target); }
  }), { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => observer.observe(el));
}
function initAll(): void { initI18n(); initNav(); initReveal(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();