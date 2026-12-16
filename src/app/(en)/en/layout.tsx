import type { Metadata } from "next";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: { default: "Arya Septian Anggara — Independent Developer", template: "%s — Arya Septian Anggara" },
  description: "Arya Septian Anggara. Independent developer building Kawi and software for the web.",
  alternates: { canonical: "/en", languages: { id: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aryaseptian.my.id/en",
    siteName: "Arya Septian Anggara",
    title: "Arya Septian Anggara — Independent Developer",
    description: "Selected work: Kawi, kawi-corpus, and web development."
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Independent Developer",
    description: "Independent developer from Tangerang, Indonesia. Building Kawi and software for the web."
  },
  robots: { index: true, follow: true }
};

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
