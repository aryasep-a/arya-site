import "lenis/dist/lenis.css";
import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    let disposed = false;
    let destroy = () => {};

    const initialize = async () => {
      // GSAP and Lenis must stay out of Astro's server-rendered module graph.
      // Importing GSAP at module scope makes Vercel's Node runtime parse its
      // browser ESM entry as CommonJS and causes every SSR route to return 500.
      const [{ default: gsap }, { default: ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
          import("lenis"),
        ]);

      if (disposed) return;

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
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: { trigger: section, start: "top 95%", end: "top 65%", once: true },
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
              scrollTrigger: { trigger: section, start: "top 95%", once: true },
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

      destroy = () => {
        window.removeEventListener("scroll", updateProgress);
        window.removeEventListener("resize", updateProgress);
        context.revert();
        lenis?.off("scroll", onLenisScroll);
        if (lenis) {
          gsap.ticker.remove(ticker);
          lenis.destroy();
        }
      };
    };

    void initialize();

    return () => {
      disposed = true;
      destroy();
    };
  }, []);

  return <span hidden aria-hidden="true" />;
}
