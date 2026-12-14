"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

type Command = { label: string; detail: string; run: () => void };

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const close = () => {
    dialogRef.current?.close();
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };
  const go = (id: string) => {
    close();
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 30);
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      close();
    } catch {
      window.location.href = `mailto:${site.email}`;
      close();
    }
  };
  const toggleTheme = () => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem("arya-theme", next); } catch {}
    close();
  };

  const commands: Command[] = [
    { label: "Beranda", detail: "Navigasi / hero", run: () => go("top") },
    { label: "Karya terpilih", detail: "Navigasi / projects", run: () => go("work") },
    { label: "Stack & cara kerja", detail: "Navigasi / stack", run: () => go("stack") },
    { label: "Jasa website", detail: "Navigasi / services", run: () => go("services") },
    { label: "Tentang", detail: "Navigasi / about", run: () => go("about") },
    { label: "Kontak", detail: "Navigasi / contact", run: () => go("contact") },
    ...projects.map((project) => ({ label: project.name, detail: project.path, run: () => go(project.id) })),
    { label: "Ganti tema", detail: "Appearance / light ↔ dark", run: toggleTheme },
    { label: "Salin email", detail: site.email, run: copyEmail },
  ];
  const filtered = useMemo(() => commands.filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query.toLowerCase())), [commands, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape" && open) {
        dialogRef.current?.close();
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter" && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <>
      <button className="command-trigger" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <span>COMMAND</span><kbd>⌘ K</kbd>
      </button>
      <dialog ref={dialogRef} className="command-dialog" aria-label="Command palette" onClose={() => setOpen(false)} onClick={(event) => { if (event.target === dialogRef.current) close(); }}>
        <div className="command-box">
          <label className="sr-only" htmlFor="command-search">Cari perintah</label>
          <input id="command-search" ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={onInputKeyDown} aria-controls="command-results" aria-activedescendant={filtered[activeIndex] ? `command-${activeIndex}` : undefined} placeholder="Ketik perintah atau nama proyek..." />
          <div className="command-results" id="command-results" role="listbox" aria-label="Hasil perintah">
            {filtered.length ? filtered.map((item, index) => (
              <button type="button" role="option" aria-selected={index === activeIndex} id={`command-${index}`} className={index === activeIndex ? "is-active" : ""} key={item.label} onMouseEnter={() => setActiveIndex(index)} onClick={item.run}>
                <span>{item.label}</span><small>{item.detail}</small>
              </button>
            )) : <p className="command-empty">Tidak ada perintah yang cocok.</p>}
          </div>
          <div className="command-foot"><span>↑ ↓ pilih · ENTER jalankan · ESC tutup</span><span>ARYA / COMMAND</span></div>
        </div>
      </dialog>
    </>
  );
}
