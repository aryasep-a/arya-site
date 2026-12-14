import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Bricolage_Grotesque,
  Geist_Mono,
  Instrument_Sans,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap", preload: true });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap", preload: false });
const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-serif", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: { default: "Arya Septian Anggara — Independent Developer", template: "%s — Arya Septian Anggara" },
  description: "Portfolio Arya Septian Anggara: membangun model bahasa Kawi, pipeline dataset, dan website dengan pendekatan yang bisa diperiksa.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://aryaseptian.my.id",
    siteName: "Arya Septian Anggara",
    title: "Arya Septian Anggara — Independent Developer",
    description: "Tiga case file nyata: Kawi, kawi-corpus, dan website portfolio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Independent Developer",
    description: "Kawi, kawi-corpus, dan website portfolio. Proses dan status ditulis apa adanya.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#0E0E0C" }, { media: "(prefers-color-scheme: light)", color: "#F2EEE6" }],
};

const themeInit = `(() => {
  const root = document.documentElement;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  };
  try {
    const saved = localStorage.getItem("arya-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(saved === "light" || saved === "dark" ? saved : (prefersDark ? "dark" : "light"));

    const bootKey = "arya-console-booted";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasBooted = localStorage.getItem(bootKey) === "1";
    if (reducedMotion || hasBooted) {
      root.dataset.boot = "skip";
    } else {
      root.dataset.boot = "show";
      localStorage.setItem(bootKey, "1");
    }
  } catch {
    root.dataset.theme = "dark";
    root.dataset.boot = "skip";
  }

  const syncThemeControl = () => {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;
    const isLight = root.dataset.theme === "light";
    button.setAttribute("aria-label", isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang");
    const label = button.querySelector("[data-theme-label]");
    if (label) label.textContent = isLight ? "DARK" : "LIGHT";
  };

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest("[data-theme-toggle]")) return;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("arya-theme", next); } catch {}
    syncThemeControl();
    window.dispatchEvent(new Event("arya-theme-change"));
  });
  window.addEventListener("arya-theme-change", syncThemeControl);

  const startClock = () => {
    const clock = document.querySelector("[data-local-time]");
    if (!clock) return;
    const formatter = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const update = () => { clock.textContent = formatter.format(new Date()) + " WIB"; };
    update();
    window.setInterval(update, 1000);
  };

  const onReady = () => {
    syncThemeControl();
    startClock();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    onReady();
  }
})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head><Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body className={[display.variable, mono.variable, body.variable, serif.variable].join(" ")}>
        {children}
      </body>
    </html>
  );
}
