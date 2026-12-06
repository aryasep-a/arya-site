// Lenis smooth scroll + GSAP entrance animations.
// Safety: text is visible by default in CSS; animations only transform/opacity FROM visible states.
// Everything is skipped under prefers-reduced-motion.
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);

export function initMotion(): void {
  if (reduced) return; // static rendering, no Lenis, no GSAP

  let lenis: Lenis | null = null;
  try {
    lenis = new Lenis({ autoRaf: true, duration: 1.1 });
    lenis.on('scroll', ScrollTrigger.update);
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis!.scrollTo(target as HTMLElement, { offset: -60 });
          history.replaceState(null, '', id);
        }
      });
    });
  } catch {
    lenis = null; // native scrolling remains
  }

  try {
    // hero title: split into word spans, reveal per word (from visible → only transform/opacity targets)
    const title = document.getElementById('hero-title');
    if (title) {
      const nodes = Array.from(title.childNodes);
      const words: Element[] = [];
      nodes.forEach((node) => {
        if (node.nodeType !== Node.TEXT_NODE) return;
        const parts = (node.textContent || '').split(/\s+/).filter(Boolean);
        const frag = document.createDocumentFragment();
        parts.forEach((w) => {
          const span = document.createElement('span');
          span.className = 'w';
          span.textContent = w;
          frag.appendChild(span);
          frag.appendChild(document.createTextNode(' '));
          words.push(span);
        });
        title.replaceChild(frag, node);
      });
      gsap.from(words, {
        opacity: 0,
        y: '0.6em',
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: title, start: 'top 85%', once: true },
      });
      // safety net: if ScrollTrigger never fires (edge cases), force visibility
      setTimeout(() => gsap.set(words, { opacity: 1, y: 0 }), 3000);
    }

    gsap.utils.toArray<HTMLElement>('.card, .tl li, .stat, .contact-grid a').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 24,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  } catch {
    // animation failure must never hide content
    gsap.set('[class*="w"]', { opacity: 1, y: 0 });
    gsap.set('.card, .tl li, .stat, .contact-grid a', { opacity: 1, y: 0 });
  }
}
