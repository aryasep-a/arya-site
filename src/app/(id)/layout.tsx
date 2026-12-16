import type { Metadata, Viewport } from "next";
import "../globals.css";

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
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Developer",
    description: "Independent developer from Tangerang, Indonesia. Building Kawi and software for the web."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f2f3f5" }, { media: "(prefers-color-scheme: dark)", color: "#11151b" }]
};

export default function IndonesianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
