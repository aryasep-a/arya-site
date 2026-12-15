"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = status === "copied" ? "Copied email" : status === "error" ? "Copy email failed" : "Copy email";
  return (
    <button className="copy-email" type="button" onClick={copyEmail} aria-label={label}>
      <span className="copy-email-label">{status === "copied" ? "Copied" : status === "error" ? "Try again" : "Copy email"}</span>
      <span className="copy-email-address">{email}</span>
      <span className="copy-email-icon" aria-hidden="true">{status === "copied" ? "✓" : "↗"}</span>
      <span className="sr-only" aria-live="polite">{status === "copied" ? "Email address copied to clipboard." : status === "error" ? "Could not access clipboard. Check browser permissions." : ""}</span>
    </button>
  );
}
