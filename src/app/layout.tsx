import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: { default: "Arya Septian Anggara — Developer", template: "%s — Arya Septian Anggara" },
  description: "Arya Septian Anggara. Independent developer building Kawi and software for the web.",
  alternates: { canonical: "/", languages: { id: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://aryaseptian.my.id",
    siteName: "Arya Septian Anggara",
    title: "Arya Septian Anggara — Developer",
    description: "Selected work: Kawi, kawi-corpus, and web development."
  },
  twitter: { card: "summary_large_image", title: "Arya Septian Anggara — Developer" },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f2f3f5" }, { media: "(prefers-color-scheme: dark)", color: "#11151b" }]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body className={geist.variable + " " + mono.variable}>{children}</body></html>;
}
