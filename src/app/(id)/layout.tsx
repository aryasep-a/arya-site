import type { Metadata, Viewport } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: { default: "Arya Septian Anggara — Developer Independen", template: "%s — Arya Septian Anggara" },
  description: "Developer independen dari Tangerang. Membangun Kawi (LLM bilingual dari nol) dan software untuk web.",
  alternates: { canonical: "/", languages: { id: "/", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://aryaseptian.my.id",
    siteName: "Arya Septian Anggara",
    title: "Arya Septian Anggara — Developer Independen",
    description: "Karya terpilih: Kawi, kawi-corpus, dan pengembangan web.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Arya Septian Anggara — Developer Independen" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Developer Independen",
    description: "Developer independen dari Tangerang, Indonesia. Membangun Kawi dan software untuk web.",
    images: ["/opengraph-image"]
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
