import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap", preload: true });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap", preload: false });
export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: { default: "Arya Septian Anggara — Independent Developer", template: "%s — Arya Septian Anggara" },
  description: "Portfolio Arya Septian Anggara: Kawi, dataset kawi-corpus, dan pengembangan web.",
  alternates: { canonical: "/", languages: { id: "/", en: "/en" } },
  openGraph: { type: "website", locale: "id_ID", url: "https://aryaseptian.my.id", siteName: "Arya Septian Anggara", title: "Arya Septian Anggara — Independent Developer", description: "Membangun Kawi dari nol dan software yang bisa diperiksa prosesnya." },
  twitter: { card: "summary_large_image", title: "Arya Septian Anggara — Independent Developer", description: "Kawi, kawi-corpus, dan pengembangan web." },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0E0E0C" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body className={[display.variable, mono.variable, body.variable].join(" ")}>{children}</body></html>;
}
