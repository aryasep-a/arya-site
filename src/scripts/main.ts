import { initI18n } from '../data/i18n';

function initNavigation(): void {
  const trigger = document.getElementById('nav-burger') as HTMLButtonElement | null;
  const dialog = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  const closeButton = document.getElementById('nav-close') as HTMLButtonElement | null;

  if (!trigger || !dialog || !closeButton) return;

  const open = (): void => {
    if (dialog.open) return;
    dialog.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    trigger.setAttribute('aria-label', 'Close navigation');
  };

  const close = (): void => {
    if (dialog.open) dialog.close();
  };

  trigger.addEventListener('click', () => dialog.open ? close() : open());
  closeButton.addEventListener('click', close);

  dialog.addEventListener('click', (event) => {
    const target = event.target;
    if (target === dialog || (target instanceof Element && target.closest('a'))) close();
  });

  dialog.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-label', 'Open navigation');
  });
}

function initPageContext(): void {
  const pageNode = document.getElementById('island-page');
  const sectionNode = document.getElementById('island-section');
  const toolbar = document.querySelector<HTMLElement>('.app-toolbar');

  if (!pageNode || !sectionNode || !toolbar) return;

  const isKawi = toolbar.dataset.page === 'kawi';
  pageNode.textContent = isKawi ? 'KAWI' : 'ARYA';

  const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
  const fallbackLabels: Record<string, string> = {
    top: 'OVERVIEW',
    about: 'ABOUT',
    work: 'PROJECTS',
    skills: 'CAPABILITIES',
    journey: 'JOURNEY',
    contact: 'CONTACT',
    'kawi-progress': 'TRAINING STATUS',
    snapshot: 'SNAPSHOT',
    timeline: 'TIMELINE',
    next: 'NEXT STEPS',
    resources: 'RESOURCES',
  };

  const labelOf = (section: HTMLElement): string =>
    section.dataset.islandLabel || fallbackLabels[section.id] || section.id.replace(/[-_]/g, ' ').toUpperCase();

  if (!('IntersectionObserver' in window) || sections.length === 0) {
    sectionNode.textContent = isKawi ? 'PROJECT' : 'OVERVIEW';
    return;
  }

  const visible = new Map<HTMLElement, number>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const element = entry.target as HTMLElement;
      if (entry.isIntersecting) visible.set(element, entry.intersectionRatio);
      else visible.delete(element);
    }

    const active = [...visible.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    if (active) sectionNode.textContent = labelOf(active);
  }, {
    rootMargin: '-22% 0px -58% 0px',
    threshold: [0, 0.1, 0.25, 0.5, 0.75],
  });

  sections.forEach((section) => observer.observe(section));

  if (location.hash) {
    const target = document.querySelector<HTMLElement>(location.hash);
    const section = target?.closest<HTMLElement>('section[id]');
    if (section) sectionNode.textContent = labelOf(section);
  }
}

function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('in'));
    return;
  }

  document.documentElement.classList.add('reveal-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

  items.forEach((item) => observer.observe(item));
}

function copyFallback(value: string): boolean {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  field.style.pointerEvents = 'none';
  document.body.append(field);
  field.select();

  let copied = false;
  try {
    const legacyExec = (document as unknown as { execCommand: (commandId: string) => boolean }).execCommand;
    copied = legacyExec.call(document, 'copy');
  } catch {
    copied = false;
  }

  field.remove();
  return copied;
}

function initEmailCopy(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'));
  const address = 'aryasep.anggara@gmail.com';

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      let copied = false;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(address);
          copied = true;
        } else {
          copied = copyFallback(address);
        }
      } catch {
        copied = copyFallback(address);
      }

      const english = document.documentElement.lang === 'en';
      const region = button.closest<HTMLElement>('.contact-panel');
      const feedback = region?.querySelector<HTMLElement>('[data-copy-feedback]');

      button.classList.toggle('is-copied', copied);
      button.setAttribute('aria-label', copied
        ? (english ? 'Email address copied' : 'Alamat email berhasil disalin')
        : (english ? 'Could not copy email address' : 'Gagal menyalin alamat email'));

      if (feedback) {
        feedback.textContent = copied
          ? (english ? 'Email address copied to clipboard.' : 'Alamat email berhasil disalin.')
          : (english ? 'Clipboard access is unavailable in this browser.' : 'Clipboard tidak tersedia di browser ini.');
      }
    });
  });
}

function initAll(): void {
  initI18n();
  initNavigation();
  initPageContext();
  initReveal();
  initEmailCopy();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll, { once: true });
} else {
  initAll();
}
