"use client";

import { useEffect, useState } from "react";

const lines = [
  "whoami       → Arya Septian Anggara",
  "location     → Tangerang, Indonesia",
  "stack        → Next.js / TypeScript / Python / MongoDB / Docker",
  "web projects → open for inquiry",
];

export function TerminalPanel() {
  const [visible, setVisible] = useState<string[]>([]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = window.setTimeout(() => setVisible(lines), 0);
      return () => window.clearTimeout(timer);
    }
    let line = 0;
    let char = 0;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      if (line >= lines.length) return;
      const current = lines[line];
      char += 1;
      setVisible((prev) => {
        const next = [...prev];
        next[line] = current.slice(0, char);
        return next;
      });
      if (char >= current.length) {
        line += 1;
        char = 0;
        timer = setTimeout(type, 150);
      } else {
        timer = setTimeout(type, 15);
      }
    };
    timer = setTimeout(type, 220);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="terminal" aria-label="Terminal profil Arya">
      <div className="terminal-top"><span>SESSION / PROFILE</span><span className="terminal-state"><i /> LOCAL</span></div>
      <div className="terminal-body" aria-hidden="true">
        <p className="terminal-command"><b>arya@console</b>:~$ ./whoami</p>
        {lines.map((line, index) => <p className="terminal-line" key={line}>{visible[index] ?? ""}{index === visible.length - 1 && visible[index] !== line ? <span className="cursor" /> : null}</p>)}
      </div>
      <div className="sr-only">{lines.map((line) => <p key={line}>{line.replace("→", ":")}</p>)}</div>
      <div className="terminal-bottom"><span>PROFILE.DAT</span><span>READ ONLY</span></div>
    </div>
  );
}
