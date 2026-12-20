import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);

    const progressBar = document.getElementById("scroll-progress-bar");
    const updateProgress = () => {
      if (!progressBar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    };

    const lenis = reduced
      ? null
      : new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, anchors: true });
    const onLenisScroll = () => ScrollTrigger.update();
    const ticker = (time: number) => lenis?.raf(time * 1000);
    lenis?.on("scroll", onLenisScroll);
    if (lenis) {
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>("[data-motion-reveal]").forEach((section) => {
        gsap.fromTo(
          section,
          { "--section-line": 0 },
          {
            "--section-line": 1,
            duration: 0.78,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          },
        );

        gsap.fromTo(
          section.querySelectorAll(
            ".section-kicker, .section-heading, .section-lede, .work-grid, .lab-grid, .capability-grid, .contact-panel",
          ),
          { y: 22, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".spotlight-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 92%", end: "top 48%", scrub: 0.65 },
          },
        );
      });
    });

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
    ScrollTrigger.refresh();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      context.revert();
      lenis?.off("scroll", onLenisScroll);
      if (lenis) {
        gsap.ticker.remove(ticker);
        lenis.destroy();
      }
    };
  }, []);

  return <span hidden aria-hidden="true" />;
}
