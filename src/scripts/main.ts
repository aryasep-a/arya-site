import { initI18n } from '../data/i18n';
function initNav(): void {
 const trigger=document.getElementById('nav-burger') as HTMLButtonElement|null;
 const dialog=document.getElementById('mobile-nav') as HTMLDialogElement|null;
 const close=document.getElementById('nav-close') as HTMLButtonElement|null;
 if(!trigger||!dialog||!close)return;
 const mobile=window.matchMedia('(max-width:700px)');
 const sync=():void=>{trigger.hidden=!mobile.matches;if(!mobile.matches&&dialog.open)dialog.close()};
 const open=():void=>{if(!mobile.matches||dialog.open)return;dialog.showModal();trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-label','Close navigation');document.body.classList.add('nav-dialog-open')};
 const shut=():void=>{if(dialog.open)dialog.close()};
 trigger.addEventListener('click',()=>dialog.open?shut():open());
 close.addEventListener('click',shut);
 dialog.addEventListener('click',event=>{if(event.target===dialog||(event.target instanceof Element&&event.target.closest('a')))shut()});
 dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-label','Open navigation');document.body.classList.remove('nav-dialog-open')});
 mobile.addEventListener('change',sync);sync();
}
function initReveal():void{const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const items=document.querySelectorAll<HTMLElement>('.reveal');if(reduced||!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('in'));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add('in');observer.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -5% 0px'});items.forEach(el=>observer.observe(el))}
function initEmailCopy():void{
 const buttons=document.querySelectorAll<HTMLButtonElement>('[data-copy-email]');
 const address=String.fromCharCode(97,114,121,97,115,101,112,46,97,110,103,103,97,114,97,64,103,109,97,105,108,46,99,111,109);
 const copyFallback=():boolean=>{
  const field=document.createElement('textarea');field.value=address;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();
  let copied=false;try{copied=document.execCommand('copy')}catch{/* clipboard fallback unavailable */}field.remove();return copied;
 };
 buttons.forEach(button=>button.addEventListener('click',async()=>{
  let copied=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(address);copied=true}else copied=copyFallback()}catch{copied=copyFallback()}
  const label=copied?'Email copied':'Copy failed';
  button.setAttribute('aria-label',label);
  const region=button.closest<HTMLElement>('.contact-frame, .contact');
  let feedback=region?.querySelector<HTMLElement>('[data-copy-feedback]');
  if(!feedback&&region){feedback=document.createElement('p');feedback.className='copy-feedback';feedback.setAttribute('data-copy-feedback','');feedback.setAttribute('aria-live','polite');region.append(feedback)}
  if(feedback)feedback.textContent=copied?'Alamat email berhasil disalin.':'Clipboard tidak tersedia. Coba browser yang mendukung salin teks.';
  button.classList.toggle('is-copied',copied);
 }));
}
function initAll():void{initI18n();initNav();initReveal();initEmailCopy()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initAll,{once:true});else initAll();