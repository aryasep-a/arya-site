"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type MotionRevealComponent = typeof import("./motion-reveal").MotionReveal;

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [MotionReveal, setMotionReveal] = useState<MotionRevealComponent | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = elementRef.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void import("./motion-reveal").then((module) => {
          setMotionReveal(() => module.MotionReveal);
        });
      }
    }, { rootMargin: "0px 0px 12% 0px", threshold: 0.01 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (MotionReveal) {
    return <MotionReveal className={className}>{children}</MotionReveal>;
  }

  return <div ref={elementRef} className={className}>{children}</div>;
}
