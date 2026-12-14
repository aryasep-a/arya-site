export type Locale = "id" | "en";

export const messages = {
  id: {
    nav: { work: "Karya", stack: "Stack & cara kerja", services: "Jasa", about: "Tentang", contact: "Kontak" },
    hero: { eyebrow: "INDEPENDENT BUILDER / TANGERANG, ID", line: "Membangun sistem yang benar-benar jalan.", cta: "Lihat karya" },
  },
  en: {
    nav: { work: "Work", stack: "Stack & method", services: "Services", about: "About", contact: "Contact" },
    hero: { eyebrow: "INDEPENDENT BUILDER / TANGERANG, ID", line: "Building systems that actually run.", cta: "Explore work" },
  },
} as const;

export const defaultLocale: Locale = "id";
