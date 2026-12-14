"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"));
    return () => window.cancelAnimationFrame(frame);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem("arya-theme", next); } catch {}
    setTheme(next);
  };
  return (
    <button className="utility-button" type="button" onClick={toggle} aria-label={`Aktifkan mode ${theme === "dark" ? "terang" : "gelap"}`}>
      <span aria-hidden="true">{theme === "dark" ? "LIGHT" : "DARK"}</span>
    </button>
  );
}
