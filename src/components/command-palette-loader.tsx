"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LazyCommandPalette = dynamic(
  () => import("./command-palette").then((module) => module.CommandPalette),
  { ssr: false },
);

export function CommandPaletteLoader() {
  const [loaded, setLoaded] = useState(false);

  const open = () => {
    setLoaded(true);
    window.dispatchEvent(new Event("arya-open-command"));
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setLoaded(true);
        window.dispatchEvent(new Event("arya-open-command"));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button className="command-trigger" type="button" onClick={open} aria-haspopup="dialog">
        <span>COMMAND</span><kbd>⌘ K</kbd>
      </button>
      {loaded ? <LazyCommandPalette hideTrigger initialOpen /> : null}
    </>
  );
}
