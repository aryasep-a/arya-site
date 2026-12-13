import { initI18n } from '../data/i18n';

function initNav(): void {
  const trigger = document.getElementById('nav-burger') as HTMLButtonElement | null;
  const dialog = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  const close = document.getElementById('nav-close') as HTMLButtonElement | null;
  if (!trigger || !dialog || !close) return;

  const open = (): void => {
    if (dialog.open) return;
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-label', 'Close navigation');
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
    trigger.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('nav-dialog-open');
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && dialog.open) shut(); });
}

function initPageContext(): void {
  const page = document.getElementById('island-page');
  const section = document.getElementById('island-section');
  const header = document.querySelector<HTMLElement>('.app-toolbar');
  if (!page || !section || !header) return;
  const isKawi = header.dataset.page === 'kawi';
  page.textContent = isKawi ? 'KAWI' : 'ARYA';
  const candidates = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  const labels: Record<string, string> = {
    top: 'OVERVIEW', about: 'ABOUT', work: 'PROJECTS', skills: 'SKILLS',
    journey: 'JOURNEY', contact: 'CONTACT',
    'kawi-progress': 'PROGRESS', 'snap-title': 'SNAPSHOT',
    'kawi-tl-title': 'TIMELINE', 'kawi-next-title': 'NEXT STEPS',
    'kawi-links-title': 'RESOURCES'
  };
  const labelFor = (el: HTMLElement): string => labels[el.id] || el.dataset.islandLabel || el.id.replace(/[-_]/g, ' ').toUpperCase();
  if (!('IntersectionObserver' in window) || !candidates.length) {
    section.textContent = isKawi ? 'PROJECT' : 'OVERVIEW';
    return;
  }
  const visible = new Map<HTMLElement, number>();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.set(el, entry.intersectionRatio);
      else visible.delete(el);
    });
    const active = [...visible.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (active) section.textContent = labelFor(active);
  }, { rootMargin: '-18% 0px -58% 0px', threshold: [0, .1, .25, .5, .75] });
  candidates.forEach((el) => observer.observe(el));
  if (location.hash) {
    const target = document.querySelector<HTMLElement>(location.hash);
    if (target) section.textContent = labelFor(target.closest('section') || target);
  }
}

function initReveal(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      (entry.target as HTMLElement).classList.add('in');
      observer.unobserve(entry.target);
    }
  }), { threshold: .08, rootMargin: '0px 0px -5% 0px' });
  items.forEach((el) => observer.observe(el));
}

function initEmailCopy(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-email]');
  const address = atob('YXJ5YXNlcC5hbmdnYXJhQGdtYWlsLmNvbQ==');
  const copyFallback = (): boolean => {
    const field = document.createElement('textarea');
    field.value = address;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* clipboard fallback unavailable */ }
    field.remove();
    return copied;
  };
  buttons.forEach((button) => button.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(address); copied = true; }
      else copied = copyFallback();
    } catch { copied = copyFallback(); }
    button.setAttribute('aria-label', copied ? 'Email copied' : 'Copy failed');
    const region = button.closest<HTMLElement>('.contact-frame, .contact');
    let feedback = region?.querySelector<HTMLElement>('[data-copy-feedback]');
    if (!feedback && region) {
      feedback = document.createElement('p');
      feedback.className = 'copy-feedback';
      feedback.setAttribute('data-copy-feedback', '');
      feedback.setAttribute('aria-live', 'polite');
      region.append(feedback);
    }
    if (feedback) feedback.textContent = copied ? 'Alamat email berhasil disalin.' : 'Clipboard tidak tersedia. Coba browser yang mendukung salin teks.';
    button.classList.toggle('is-copied', copied);
  }));
}

function initAll(): void {
  initI18n();
  initNav();
  initPageContext();
  initReveal();
  initEmailCopy();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll, { once: true });
else initAll();