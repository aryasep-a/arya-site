import { initI18n } from '../data/i18n';

function syncLabels(): void {
  const english = document.documentElement.lang === 'en';
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('[data-label-id]'))) {
    const label = english ? el.dataset.labelEn : el.dataset.labelId;
    if (label) el.setAttribute('aria-label', label);
  }
}

function initNavigation(): void {
  const trigger = document.getElementById('nav-open');
  const dialog = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  const closeButton = document.getElementById('nav-close');
  if (!trigger || !dialog || !closeButton) return;

  const setOpen = (open: boolean): void => {
    trigger.setAttribute('aria-expanded', String(open));
  };

  trigger.addEventListener('click', () => {
    if (!dialog.open) dialog.showModal();
    setOpen(true);
  });

  const close = (): void => {
    if (dialog.open) dialog.close();
  };

  closeButton.addEventListener('click', close);
  dialog.addEventListener('close', () => setOpen(false));
  dialog.addEventListener('click', (event) => {
    const target = event.target;
    if (target === dialog || (target instanceof Element && target.closest('a'))) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) close();
  });
}

function initSpy(): void {
  if (!document.getElementById('work')) return;
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy]'));
  const sections = links
    .map((link) => document.getElementById(link.dataset.spy || ''))
    .filter((section): section is HTMLElement => section !== null);
  if (!sections.length) return;

  const mark = (): void => {
    const line = window.scrollY + 88;
    let current = sections[0].id;
    for (const section of sections) {
      if (section.offsetTop <= line) current = section.id;
    }
    for (const link of links) {
      if (link.dataset.spy === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  mark();
  window.addEventListener('scroll', mark, { passive: true });
}

function initCopy(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'));
  const address = 'aryasep.anggara@gmail.com';
  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const english = document.documentElement.lang === 'en';
      let copied = false;
      try {
        await navigator.clipboard.writeText(address);
        copied = true;
      } catch {
        copied = false;
      }
      const feedback = button.parentElement?.querySelector<HTMLElement>('[data-copy-feedback]');
      if (!feedback) return;
      feedback.textContent = copied
        ? (english ? 'Email address copied.' : 'Alamat email berhasil disalin.')
        : (english ? 'Could not copy the email address.' : 'Gagal menyalin alamat email.');
    });
  }
}

initI18n();
syncLabels();
document.addEventListener('langchange', syncLabels);
initNavigation();
initSpy();
initCopy();
