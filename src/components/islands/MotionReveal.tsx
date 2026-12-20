import { animate, inView } from "motion";
import { useEffect } from "react";

export default function MotionReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("motion-ready");

    const stop = inView(
      "[data-motion-reveal]",
      (element) => {
        if (!(element instanceof HTMLElement)) return;
        if (element.getAttribute("data-revealed") === "true") return;

        element.setAttribute("data-revealed", "true");
        if (reducedMotion) {
          element.style.opacity = "1";
          element.style.transform = "none";
          return;
        }

        animate(element, { opacity: 1, y: 0 }, {
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        });
      },
      { amount: 0.2 },
    );

    return () => {
      stop();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
