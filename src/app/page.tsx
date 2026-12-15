import type { Metadata } from "next";
import { PortfolioHome, portfolioMetadata } from "@/components/portfolio-home";

export const metadata: Metadata = portfolioMetadata;

export default function HomePage() {
  return <PortfolioHome locale="id" />;
}
