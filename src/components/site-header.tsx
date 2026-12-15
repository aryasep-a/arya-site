import Link from "next/link";
import { MobileDock } from "@/components/mobile-dock";

export function SiteHeader({ locale = "id" }: { locale?: "id" | "en" }) {
  const english = locale === "en";
  const prefix = english ? "/en" : "";
  return (
    <>
      <header className="site-header">
        <Link className="brand-mark" href={english ? "/en" : "/"} aria-label="Arya home">arya<span>.</span></Link>
        <nav className="desktop-nav" aria-label={english ? "Main navigation" : "Navigasi utama"}>
          <a href={prefix || "/"}>{english ? "Home" : "Home"}</a>
          <a href={`${prefix}/profile`}>{english ? "Profile" : "Profil"}</a>
          <a href={`${prefix}#work`}>{english ? "Work" : "Karya"}</a>
          <a href={`${prefix}#contact`}>{english ? "Contact" : "Kontak"}</a>
        </nav>
        <div className="header-right">
          <span className="availability-pill"><i /> {english ? "AVAILABLE" : "TERBUKA"}</span>
          <div className="language-switch" aria-label="Language">
            <Link href="/" aria-current={!english ? "page" : undefined}>ID</Link>
            <Link href="/en" aria-current={english ? "page" : undefined}>EN</Link>
          </div>
        </div>
      </header>
      <MobileDock locale={locale} />
    </>
  );
}
