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

  const setOpen = (open: boolean): void => trigger.setAttribute('aria-expanded', String(open));
  trigger.addEventListener('click', () => {
    if (!dialog.open) dialog.showModal();
    setOpen(true);
  });

  const close = (): void => { if (dialog.open) dialog.close(); };
  closeButton.addEventListener('click', close);
  dialog.addEventListener('close', () => setOpen(false));
  dialog.addEventListener('click', (event) => {
    const target = event.target;
    if (target === dialog || (target instanceof Element && target.closest('a'))) close();
  });
}

const sectionNames: Record<string, { id: string; en: string }> = {
  top: { id: 'INTRO', en: 'INTRO' },
  work: { id: 'PROYEK', en: 'WORK' },
  about: { id: 'TENTANG', en: 'ABOUT' },
  skills: { id: 'KEAHLIAN', en: 'SKILLS' },
  journey: { id: 'PERJALANAN', en: 'JOURNEY' },
  contact: { id: 'KONTAK', en: 'CONTACT' },
  progress: { id: 'PROGRES', en: 'PROGRESS' },
  snapshot: { id: 'SNAPSHOT', en: 'SNAPSHOT' },
  timeline: { id: 'LINIMASA', en: 'TIMELINE' },
  next: { id: 'BERIKUTNYA', en: 'NEXT' },
  resources: { id: 'REFERENSI', en: 'RESOURCES' },
  notfound: { id: 'TIDAK ADA', en: 'NOT FOUND' },
};

function initStatusHub(): void {
  const hub = document.getElementById('status-hub');
  const pageLabel = document.getElementById('status-page');
  const sectionLabel = document.getElementById('status-section');
  const percentLabel = document.getElementById('status-percent');
  const progressBar = document.getElementById('status-progress');
  if (!hub || !pageLabel || !sectionLabel || !percentLabel || !progressBar) return;

  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHome = path === '/';
  const isKawi = path === '/kawi';
  const isEnglish = (): boolean => document.documentElement.lang === 'en';
  const sections = (isHome
    ? ['top', 'work', 'about', 'skills', 'journey', 'contact']
    : isKawi
      ? ['top', 'progress', 'snapshot', 'timeline', 'next', 'resources', 'contact']
      : []
  ).map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);

  let frame = 0;
  const update = (): void => {
    frame = 0;
    const english = isEnglish();
    const page = isHome ? (english ? 'HOME' : 'BERANDA') : isKawi ? 'KAWI' : '404';
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
    const marker = window.scrollY + Math.max(96, document.querySelector('.site-header')?.getBoundingClientRect().height ?? 72) + 36;
    let active = sections[0]?.id ?? (isHome ? 'top' : isKawi ? 'progress' : 'notfound');
    for (const section of sections) {
      if (section.offsetTop <= marker) active = section.id;
    }
    const name = sectionNames[active];
    pageLabel.textContent = page;
    sectionLabel.textContent = name ? (english ? name.en : name.id) : (english ? 'NOT FOUND' : 'TIDAK ADA');
    percentLabel.textContent = String(progress).padStart(2, '0') + '%';
    progressBar.style.width = progress + '%';
    hub.setAttribute('data-page', isHome ? 'home' : isKawi ? 'kawi' : 'other');

    for (const link of Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy]'))) {
      if (link.dataset.spy === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const schedule = (): void => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };
  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('load', schedule, { once: true });
  document.addEventListener('langchange', schedule);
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
initStatusHub();
initCopy();
