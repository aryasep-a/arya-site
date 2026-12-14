"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const syncTheme = () => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const frame = window.requestAnimationFrame(syncTheme);
    window.addEventListener("arya-theme-change", syncTheme);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("arya-theme-change", syncTheme);
    };
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem("arya-theme", next); } catch {}
    setTheme(next);
    window.dispatchEvent(new Event("arya-theme-change"));
  };
  return (
    <button className="utility-button" type="button" onClick={toggle} aria-label={`Aktifkan mode ${theme === "dark" ? "terang" : "gelap"}`}>
      <span aria-hidden="true">{theme === "dark" ? "LIGHT" : "DARK"}</span>
    </button>
  );
}
