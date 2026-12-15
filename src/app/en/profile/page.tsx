import type { Metadata } from "next";
import { ProfilePage } from "@/components/profile-page";

export const metadata: Metadata = {
  title: "Profile & Journey",
  description: "The story behind Arya Septian Anggara: a self-taught developer’s journey from websites and automation to building Kawi, a bilingual language model from scratch.",
  alternates: { canonical: "/en/profile", languages: { id: "/profile", en: "/en/profile" } },
  openGraph: { title: "Profile & Journey — Arya Septian Anggara", description: "A plain-language story of the projects, learning journey and Kawi language-model experiment.", type: "profile" }
};

export default function EnglishProfileRoute() {
  return <ProfilePage locale="en" />;
}
