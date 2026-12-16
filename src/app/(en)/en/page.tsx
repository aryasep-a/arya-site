import type { Metadata } from "next";
import { PortfolioHome } from "@/components/portfolio-home";

export const metadata: Metadata = {
  title: "Arya Septian Anggara — Independent Developer",
  description: "Independent developer from Tangerang, Indonesia. Building Kawi and software for the web.",
  alternates: { canonical: "/en", languages: { id: "/", en: "/en" } },
};

export default function EnglishPage() {
  return <PortfolioHome locale="en" />;
}
