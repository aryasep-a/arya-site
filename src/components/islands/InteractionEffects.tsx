import { useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

export default function InteractionEffects() {
  const tiltX = useSpring(useMotionValue(0), { stiffness: 210, damping: 24, mass: 0.45 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 210, damping: 24, mass: 0.45 });
  const magneticX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.5 });
  const magneticY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let card: HTMLElement | null = null;
    let magnetic: HTMLElement | null = null;
    const applyCardTransform = () => {
      if (!card) return;
      card.style.transform =
        "perspective(1000px) rotateX(" +
        tiltX.get() +
        "deg) rotateY(" +
        tiltY.get() +
        "deg) translate3d(0, 0, 8px)";
    };
    const unsubscribers = [
      tiltX.on("change", applyCardTransform),
      tiltY.on("change", applyCardTransform),
      magneticX.on("change", (value) => magnetic?.style.setProperty("--mag-x", `${value}px`)),
      magneticY.on("change", (value) => magnetic?.style.setProperty("--mag-y", value + "px")),
    ];

    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const nextCard = target?.closest<HTMLElement>("[data-spotlight]");
      const nextMagnetic = target?.closest<HTMLElement>("[data-magnetic]");

      if (nextCard !== card) {
        card?.removeAttribute("data-spotlight-active");
        if (card) card.style.removeProperty("transform");
        card = nextCard ?? null;
        card?.setAttribute("data-spotlight-active", "true");
      }

      if (card) {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        tiltX.set((0.5 - y) * 10);
        tiltY.set((x - 0.5) * 10);
        applyCardTransform();
      } else {
        tiltX.set(0);
        tiltY.set(0);
      }

      if (nextMagnetic) {
        if (magnetic && magnetic !== nextMagnetic) {
          magnetic.style.setProperty("--mag-x", "0px");
          magnetic.style.setProperty("--mag-y", "0px");
        }
        magnetic = nextMagnetic;
        const rect = magnetic.getBoundingClientRect();
        magneticX.set((event.clientX - rect.left - rect.width / 2) * 0.12);
        magneticY.set((event.clientY - rect.top - rect.height / 2) * 0.12);
      } else {
        magnetic = null;
        magneticX.set(0);
        magneticY.set(0);
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((node) => {
          node.style.setProperty("--mag-x", "0px");
          node.style.setProperty("--mag-y", "0px");
        });
      }
    };

    const reset = () => {
      card?.removeAttribute("data-spotlight-active");
      if (card) card.style.removeProperty("transform");
      card = null;
      magnetic = null;
      tiltX.set(0);
      tiltY.set(0);
      magneticX.set(0);
      magneticY.set(0);
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((node) => {
        node.style.setProperty("--mag-x", "0px");
        node.style.setProperty("--mag-y", "0px");
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      if (card) card.style.removeProperty("transform");
      unsubscribers.forEach((unsubscribe) => {
        unsubscribe();
      });
    };
  }, [tiltX, tiltY, magneticX, magneticY]);

  return <span hidden aria-hidden="true" />;
}
