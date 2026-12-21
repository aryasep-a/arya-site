import "lenis/dist/lenis.css";
import { useEffect } from "react";

type ScrollToOptions = { offset?: number; duration?: number; force?: boolean };
type LenisController = {
  scrollTo: (target: HTMLElement | number, options?: ScrollToOptions) => void;
};

export default function ScrollEffects() {
  useEffect(() => {
    let disposed = false;
    let destroy = () => {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: LenisController | null = null;
    delete document.documentElement.dataset.lenisReady;

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const origin = event.target instanceof Element ? event.target : null;
      const anchor = origin?.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (
        !anchor ||
        (anchor.target && anchor.target !== "_self") ||
        anchor.hasAttribute("download")
      )
        return;
      const url = new URL(anchor.getAttribute("href") ?? "", window.location.href);
      if (
        !url.hash ||
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      )
        return;

      const hash = url.hash;
      const id = decodeURIComponent(hash.slice(1));
      const isTop = id === "top" || id === "home";
      const target = isTop ? document.getElementById("home") : document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      window.history.replaceState(null, "", hash);
      const headerHeight =
        document.querySelector<HTMLElement>(".site-header")?.getBoundingClientRect().height ?? 0;
      if (isTop) {
        if (reduced || !lenis)
          target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        else lenis.scrollTo(0, { duration: 0.9, force: true });
      } else if (reduced || !lenis) {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      } else {
        lenis.scrollTo(target, { offset: -headerHeight, duration: 0.85, force: true });
      }
    };

    document.addEventListener("click", handleAnchorClick, true);

    const initialize = async () => {
      const [{ default: gsap }, { default: ScrollTrigger }, { default: Lenis }] = await Promise.all(
        [import("gsap"), import("gsap/ScrollTrigger"), import("lenis")],
      );
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const progressBar = document.getElementById("scroll-progress-bar");
      const updateProgress = () => {
        if (!progressBar) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
      };
      const lenisInstance = reduced
        ? null
        : new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: false });
      lenis = lenisInstance;
      document.documentElement.dataset.lenisReady = "true";
      const scrollCurrentHash = () => {
        const hash = window.location.hash;
        if (!hash) return;
        const id = decodeURIComponent(hash.slice(1));
        const target =
          id === "top" || id === "home"
            ? document.getElementById("home")
            : document.getElementById(id);
        if (!target) return;
        window.requestAnimationFrame(() => {
          const headerHeight =
            document.querySelector<HTMLElement>(".site-header")?.getBoundingClientRect().height ??
            0;
          if (id === "top" || id === "home") {
            if (reduced || !lenisInstance)
              target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
            else lenisInstance.scrollTo(0, { duration: 0.9, force: true });
          } else if (reduced || !lenisInstance) {
            target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          } else {
            lenisInstance.scrollTo(target, { offset: -headerHeight, duration: 0.85, force: true });
          }
        });
      };
      document.addEventListener("astro:page-load", scrollCurrentHash);
      const onLenisScroll = () => ScrollTrigger.update();
      const ticker = (time: number) => lenisInstance?.raf(time * 1000);
      lenisInstance?.on("scroll", onLenisScroll);
      if (lenisInstance) {
        gsap.ticker.add(ticker);
        gsap.ticker.lagSmoothing(0);
      }

      const context = gsap.context(() => {
        if (reduced) return;
        gsap.utils.toArray<HTMLElement>("[data-motion-reveal]").forEach((section) => {
          let sectionLine = section.querySelector<HTMLElement>(".section-line");
          if (!sectionLine) {
            sectionLine = document.createElement("span");
            sectionLine.className = "section-line";
            sectionLine.setAttribute("aria-hidden", "true");
            section.prepend(sectionLine);
          }
          gsap.fromTo(
            sectionLine,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: section, start: "top 95%", end: "top 65%", once: true },
            },
          );
          gsap.fromTo(
            section.querySelectorAll(".section-kicker, .section-heading, .section-lede"),
            { y: 22, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              stagger: 0.075,
              ease: "power3.out",
              scrollTrigger: { trigger: section, start: "top 95%", once: true },
            },
          );
          gsap.utils.toArray<HTMLElement>(".spotlight-card-wrap", section).forEach((wrap) => {
            gsap.fromTo(
              wrap,
              { y: 18, opacity: 0.35 },
              {
                y: 0,
                opacity: 1,
                ease: "none",
                scrollTrigger: { trigger: wrap, start: "top 92%", end: "top 48%", scrub: 0.65 },
              },
            );
          });
          gsap.fromTo(
            section.querySelectorAll(".capability, .contact-panel"),
            { y: 18, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: section, start: "top 88%", once: true },
            },
          );
        });
        gsap.utils.toArray<HTMLElement>(".detail-hero .detail-metric").forEach((metric, index) => {
          gsap.fromTo(
            metric,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              delay: index * 0.045,
              duration: 0.62,
              ease: "power3.out",
              scrollTrigger: { trigger: metric, start: "top 94%", once: true },
            },
          );
        });
      });
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      updateProgress();
      ScrollTrigger.refresh();

      destroy = () => {
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
        document.removeEventListener("astro:page-load", scrollCurrentHash);
        context.revert();
        lenisInstance?.off("scroll", onLenisScroll);
        if (lenisInstance) {
          gsap.ticker.remove(ticker);
          lenisInstance.destroy();
        }
      };
    };
    void initialize();
    return () => {
      disposed = true;
      delete document.documentElement.dataset.lenisReady;
      document.removeEventListener("click", handleAnchorClick, true);
      destroy();
    };
  }, []);
  return <span hidden aria-hidden="true" />;
}
