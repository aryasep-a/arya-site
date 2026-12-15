import type { Metadata } from "next";
import { ProfilePage } from "@/components/profile-page";

export const metadata: Metadata = {
  title: "Profile & Journey",
  description: "Cerita perjalanan Arya Septian Anggara, developer otodidak dari website, bot, dan tools game hingga membangun Kawi, eksperimen model bahasa bilingual dari nol.",
  alternates: { canonical: "/profile" },
  openGraph: { title: "Profile & Journey — Arya Septian Anggara", description: "Cerita perjalanan, proyek, dan eksperimen model bahasa Kawi dengan penjelasan yang mudah dipahami.", type: "profile" }
};

export default function ProfileRoute() {
  return <ProfilePage locale="id" />;
}
