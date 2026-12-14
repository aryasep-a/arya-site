"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

type Command = { id: string; label: string; detail: string };

export function CommandPalette({ hideTrigger = false, initialOpen = false }: { hideTrigger?: boolean; initialOpen?: boolean }) {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(initialOpen);
  const [activeIndex, setActiveIndex] = useState(0);
  const [themeRequest, setThemeRequest] = useState<"dark" | "light" | null>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  useEffect(() => {
    if (!themeRequest) return;
    document.documentElement.dataset.theme = themeRequest;
    document.documentElement.style.colorScheme = themeRequest;
    try { localStorage.setItem("arya-theme", themeRequest); } catch {}
    window.dispatchEvent(new Event("arya-theme-change"));
  }, [themeRequest]);

  const commands: Command[] = [
    { id: "top", label: "Beranda", detail: "Navigasi / hero" },
    { id: "work", label: "Karya terpilih", detail: "Navigasi / projects" },
    { id: "stack", label: "Stack & cara kerja", detail: "Navigasi / stack" },
    { id: "services", label: "Jasa website", detail: "Navigasi / services" },
    { id: "about", label: "Tentang", detail: "Navigasi / about" },
    { id: "contact", label: "Kontak", detail: "Navigasi / contact" },
    ...projects.map((project) => ({ id: project.id, label: project.name, detail: project.path })),
    { id: "theme", label: "Ganti tema", detail: "Appearance / light ↔ dark" },
    { id: "copy-email", label: "Salin email", detail: site.email },
  ];
  const filtered = commands.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase()));

  const runCommand = async (command: Command) => {
    if (command.id === "theme") {
      const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      setThemeRequest(current === "dark" ? "light" : "dark");
      close();
      return;
    }
    if (command.id === "copy-email") {
      try {
        await navigator.clipboard.writeText(site.email);
        close();
      } catch {
        window.location.assign(`mailto:${site.email}`);
        close();
      }
      return;
    }
    close();
    window.setTimeout(() => document.getElementById(command.id)?.scrollIntoView({ behavior: "smooth" }), 30);
  };

  useEffect(() => {
    const onExternalOpen = () => setOpen(true);
    window.addEventListener("arya-open-command", onExternalOpen);
    return () => window.removeEventListener("arya-open-command", onExternalOpen);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape" && open) {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open) {
      if (!dialog?.open) dialog?.showModal();
      const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 0);
      return () => window.clearTimeout(focusTimer);
    }
    if (dialog?.open) dialog.close();
  }, [open]);

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      void runCommand(filtered[activeIndex]);
    }
  };

  return (
    <>
      {!hideTrigger ? <button className="command-trigger" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open}>
        <span>COMMAND</span><kbd>⌘ K</kbd>
      </button> : null}
      <dialog ref={dialogRef} className="command-dialog" aria-label="Command palette" onClose={() => setOpen(false)} onClick={(event) => { if (event.target === dialogRef.current) close(); }}>
        <LazyMotion features={domAnimation}>
        <m.div className="command-box" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.18, ease: "easeOut" }}>
          <label className="sr-only" htmlFor="command-search">Cari perintah</label>
          <input id="command-search" ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }} onKeyDown={onInputKeyDown} aria-controls="command-results" aria-activedescendant={filtered[activeIndex] ? `command-${activeIndex}` : undefined} placeholder="Ketik perintah atau nama proyek..." />
          <div className="command-results" id="command-results" role="listbox" aria-label="Hasil perintah">
            {filtered.length ? filtered.map((item, index) => (
              <button type="button" role="option" aria-selected={index === activeIndex} id={`command-${index}`} className={index === activeIndex ? "is-active" : ""} key={item.id} onMouseEnter={() => setActiveIndex(index)} onClick={() => void runCommand(item)}>
                <span>{item.label}</span><small>{item.detail}</small>
              </button>
            )) : <p className="command-empty">Tidak ada perintah yang cocok.</p>}
          </div>
          <div className="command-foot"><span>↑ ↓ pilih · ENTER jalankan · ESC tutup</span><span>ARYA / COMMAND</span></div>
        </m.div>
        </LazyMotion>
      </dialog>
    </>
  );
}
