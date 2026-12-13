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

function initStatusHub(): void {
  const toggle = document.getElementById('island-toggle') as HTMLButtonElement | null;
  const panel = document.getElementById('island-panel');
  const status = document.getElementById('island-status');
  const panelSection = document.getElementById('island-panel-section');
  const panelDetail = document.getElementById('island-panel-detail');
  const panelProgress = document.getElementById('island-panel-progress');
  if (!toggle || !panel || !status || !panelSection || !panelDetail || !panelProgress) return;

  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-island-label]'));
  if (!sections.length) return;

  let activeSection = sections[0];
  let scrollTimer = 0;
  let frame = 0;
  let isScrolling = false;
  const intersecting = new Set<HTMLElement>();

  const getProgress = (): number => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return 0;
    return Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
  };

  const getActiveSectionFallback = (): HTMLElement => {
    const anchor = window.innerHeight * 0.44;
    let active = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= anchor) active = section;
      else break;
    }
    return active;
  };

  const syncContext = (scrolling = false): void => {
    const label = activeSection.dataset.islandLabel || 'PAGE';
    const progress = getProgress();
    const sectionName = label.replace(/-/g, ' ').toLowerCase();
    status.textContent = scrolling ? `SCROLL ${progress}%` : label;
    panelSection.textContent = label;
    panelDetail.textContent = scrolling
      ? `Moving through ${sectionName}. The page is ${progress}% complete.`
      : `Currently viewing ${sectionName}.`;
    panelProgress.textContent = `SCROLL ${progress}%`;
    toggle.setAttribute('aria-label', `Current section ${label}, scroll progress ${progress} percent. Open page status details`);
  };

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    toggle.classList.toggle('island-open', open);
  };

  const handleScroll = (): void => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      isScrolling = true;
      if (!('IntersectionObserver' in window)) activeSection = getActiveSectionFallback();
      syncContext(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
        syncContext(false);
      }, 850);
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const section = entry.target as HTMLElement;
        if (entry.isIntersecting) intersecting.add(section);
        else intersecting.delete(section);
      });

      const anchor = window.innerHeight * 0.44;
      const visibleSections = Array.from(intersecting);
      if (visibleSections.length) {
        activeSection = visibleSections.reduce((closest, section) => {
          const closestCenter = closest.getBoundingClientRect().top + closest.getBoundingClientRect().height / 2;
          const sectionCenter = section.getBoundingClientRect().top + section.getBoundingClientRect().height / 2;
          return Math.abs(sectionCenter - anchor) < Math.abs(closestCenter - anchor) ? section : closest;
        });
        syncContext(isScrolling);
      }
    }, { rootMargin: '-38% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', (event) => {
    if (event.target instanceof Node && !toggle.parentElement?.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });

  panel.querySelector('a')?.addEventListener('click', () => setOpen(false));
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => syncContext(false), { passive: true });
  window.addEventListener('hashchange', () => syncContext(false));
  syncContext(false);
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
  initStatusHub();
  initReveal();
  initEmailCopy();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll, { once: true });
} else {
  initAll();
}
