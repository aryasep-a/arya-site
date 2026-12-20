"use client";

import { useEffect, useRef, useState } from "react";

const LABELS = {
  id: { copy: "Salin email", copied: "Tersalin", retry: "Coba lagi", ok: "Alamat email tersalin ke clipboard.", fail: "Gagal mengakses clipboard. Periksa izin browser." },
  en: { copy: "Copy email", copied: "Copied", retry: "Try again", ok: "Email address copied to clipboard.", fail: "Could not access clipboard. Check browser permissions." },
} as const;

export function CopyEmail({ locale = "id" }: { locale?: "id" | "en" }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = LABELS[locale];

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copyEmail() {
    if (timer.current) clearTimeout(timer.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      const local = ["aryasep", "anggara"].join(".");
      const domain = ["gmail", "com"].join(".");
      await navigator.clipboard.writeText(local + "@" + domain);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    // reset kembali ke idle setelah jeda supaya label tidak "nyangkut"
    timer.current = setTimeout(() => setStatus("idle"), 2500);
  }

  const label = status === "copied" ? t.copied : status === "error" ? t.retry : t.copy;
  // Email ditampilkan sebagai teks namun dipecah menjadi beberapa span agar
  // alamat utuh tidak muncul sebagai satu string di HTML (tetap anti-scraping).
  return (
    <button className="copy-email" type="button" onClick={copyEmail} aria-label={label}>
      <span className="copy-email-icon" aria-hidden="true">{status === "copied" ? "✓" : "✉"}</span>
      <span className="copy-email-label">{label}</span>
      <span className="copy-email-address">
        <span>aryasep.anggara</span><span>@</span><span>gmail.com</span>
      </span>
      <span className="sr-only" aria-live="polite">{status === "copied" ? t.ok : status === "error" ? t.fail : ""}</span>
    </button>
  );
}
