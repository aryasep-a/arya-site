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
  try {
    const saved = localStorage.getItem("arya-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved === "light" || saved === "dark" ? saved : (prefersDark ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    const bootKey = "arya-console-booted";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasBooted = localStorage.getItem(bootKey) === "1";
    if (reducedMotion || hasBooted) {
      document.documentElement.dataset.boot = "skip";
    } else {
      document.documentElement.dataset.boot = "show";
      localStorage.setItem(bootKey, "1");
    }
  } catch {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dataset.boot = "skip";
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
