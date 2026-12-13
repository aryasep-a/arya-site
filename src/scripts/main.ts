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

  const syncTriggerLabel=():void=>{
    const en=document.documentElement.lang==='en';
    trigger.setAttribute('aria-label',dialog.open?(en?'Close navigation':'Tutup navigasi'):(en?'Open navigation':'Buka navigasi'));
  };
  trigger.addEventListener('click',()=>dialog.open?close():open());
  closeButton.addEventListener('click',close);
  document.addEventListener('langchange',syncTriggerLabel);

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
  const toggle=document.getElementById('island-toggle') as HTMLButtonElement|null;
  const panel=document.getElementById('island-panel');
  const status=document.getElementById('island-status');
  const panelSection=document.getElementById('island-panel-section');
  const panelDetail=document.getElementById('island-panel-detail');
  const panelProgress=document.getElementById('island-panel-progress');
  if(!toggle||!panel||!status||!panelSection||!panelDetail||!panelProgress)return;
  const sections=Array.from(document.querySelectorAll<HTMLElement>('[data-island-label]'));
  if(!sections.length)return;
  const names:Record<string,{id:string;en:string}>={
    INTRO:{id:'BERANDA',en:'INTRO'},PROJECTS:{id:'PROYEK',en:'PROJECTS'},ABOUT:{id:'TENTANG',en:'ABOUT'},
    CAPABILITIES:{id:'KEMAMPUAN',en:'CAPABILITIES'},JOURNEY:{id:'PERJALANAN',en:'JOURNEY'},CONTACT:{id:'KONTAK',en:'CONTACT'},
    OVERVIEW:{id:'RINGKASAN',en:'OVERVIEW'},'TRAINING STATUS':{id:'STATUS TRAINING',en:'TRAINING STATUS'},
    SNAPSHOT:{id:'SNAPSHOT',en:'SNAPSHOT'},TIMELINE:{id:'LINIMASA',en:'TIMELINE'},
    'NEXT STEPS':{id:'LANGKAH LANJUT',en:'NEXT STEPS'},RESOURCES:{id:'SUMBER',en:'RESOURCES'}
  };
  let timer=0,frame=0,scrolling=false;
  const lang=(): 'id'|'en'=>document.documentElement.lang==='en'?'en':'id';
  const progress=():number=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    return max<=0?0:Math.max(0,Math.min(100,Math.round(window.scrollY/max*100)));
  };
  const active=():HTMLElement=>{
    const anchor=window.innerHeight*.42;let current=sections[0];
    for(const section of sections){if(section.getBoundingClientRect().top<=anchor)current=section;else break;}
    return current;
  };
  const sync=(moving=false):void=>{
    const language=lang(),raw=active().dataset.islandLabel||'PAGE';
    const label=names[raw]?.[language]||raw,percent=progress(),lower=label.toLowerCase();
    status.textContent=moving?`SCROLL ${percent}%`:label;
    panelSection.textContent=label;
    panelDetail.textContent=moving
      ?(language==='en'?`Moving through ${lower}. The page is ${percent}% complete.`:`Sedang melewati bagian ${lower}. Halaman sudah ${percent}%.`)
      :(language==='en'?`Currently viewing ${lower}.`:`Sedang melihat bagian ${lower}.`);
    panelProgress.textContent=`SCROLL ${percent}%`;
    toggle.setAttribute('aria-label',language==='en'?`Current section ${label}, scroll progress ${percent} percent`:`Bagian ${label}, progres scroll ${percent} persen`);
  };
  const setOpen=(open:boolean):void=>{toggle.setAttribute('aria-expanded',String(open));panel.hidden=!open;toggle.classList.toggle('island-open',open);};
  const onScroll=():void=>{
    if(frame)return;
    frame=window.requestAnimationFrame(()=>{
      frame=0;scrolling=true;sync(true);window.clearTimeout(timer);
      timer=window.setTimeout(()=>{scrolling=false;sync(false);},850);
    });
  };
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('click',event=>{if(event.target instanceof Node&&!toggle.parentElement?.contains(event.target))setOpen(false);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setOpen(false);});
  document.addEventListener('langchange',()=>sync(scrolling));
  panel.querySelector('a')?.addEventListener('click',()=>setOpen(false));
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>sync(false),{passive:true});
  window.addEventListener('hashchange',()=>sync(false));
  sync(false);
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
  const previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;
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
  previousFocus?.focus();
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
