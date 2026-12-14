"use client";

import { useEffect, useState } from "react";

export function BootSequence() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const key = "arya-console-booted";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      if (localStorage.getItem(key) === "1" || reduced) {
        localStorage.setItem(key, "1");
        return;
      }
      const frame = window.requestAnimationFrame(() => setShow(true));
      const timer = window.setTimeout(() => {
        setShow(false);
        localStorage.setItem(key, "1");
      }, 920);
      return () => { window.cancelAnimationFrame(frame); window.clearTimeout(timer); };
    } catch {
      return;
    }
  }, []);
  if (!show) return null;
  return (
    <div className="boot-screen" role="status" aria-label="Menyiapkan console">
      <div className="boot-inner">
        <span>ARYA / SYSTEM INIT</span>
        <p>Loading workspace<span className="cursor" /></p>
        <div className="boot-track"><i /></div>
        <small>READY WHEN READY.</small>
      </div>
    </div>
  );
}
