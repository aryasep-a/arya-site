import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Geist_Mono,
  Instrument_Sans,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://aryaseptian.my.id"),
  title: {
    default: "Arya Septian Anggara — Developer & Builder",
    template: "%s — Arya Septian Anggara",
  },
  description: "Arya Septian Anggara membangun aplikasi AI, bot, backend, dan website untuk bisnis kecil.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://aryaseptian.my.id",
    siteName: "Arya Septian Anggara",
    title: "Arya Septian Anggara — Developer & Builder",
    description: "Membangun aplikasi AI, bot, backend, dan website untuk bisnis kecil.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arya Septian Anggara — Developer & Builder",
    description: "Membangun aplikasi AI, bot, backend, dan website untuk bisnis kecil.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E0E0C",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={[display.variable, mono.variable, body.variable, serif.variable].join(" ")}>
        {children}
      </body>
    </html>
  );
}
