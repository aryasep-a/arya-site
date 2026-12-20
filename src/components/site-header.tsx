import Link from "next/link";

export function SiteHeader({ locale = "id", idHref, enHref }: { locale?: "id" | "en"; idHref?: string; enHref?: string }) {
  const english = locale === "en";
  const base = english ? "/en" : "";
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand-mark" href={english ? "/en" : "/"} aria-label={english ? "Arya home" : "Beranda Arya"}>arya<span>.</span></Link>
          <nav className="desktop-nav" aria-label={english ? "Main navigation" : "Navigasi utama"}>
            <a href={base + "/#work"}>{english ? "Work" : "Karya"}</a>
            <a href={base + "/#about"}>{english ? "About" : "Tentang"}</a>
            <a href={base + "/#contact"}>{english ? "Contact" : "Kontak"}</a>
          </nav>
          <div className="header-right">
            <span className="availability-pill"><i aria-hidden="true" /> {english ? "Open to work" : "Terbuka"}</span>
            <div className="language-switch" aria-label="Language">
              <Link href={idHref ?? "/"} aria-current={!english ? "page" : undefined}>ID</Link>
              <Link href={enHref ?? "/en"} aria-current={english ? "page" : undefined}>EN</Link>
            </div>
          </div>
        </div>
      </header>
      <nav className="mobile-dock" aria-label={english ? "Quick navigation" : "Navigasi cepat"}>
        <Link href={english ? "/en#top" : "/#top"}><span aria-hidden="true">⌂</span>{english ? "Home" : "Beranda"}</Link>
        <Link href={english ? "/en#work" : "/#work"}><span aria-hidden="true">▦</span>{english ? "Work" : "Karya"}</Link>
        <Link href={english ? "/en#contact" : "/#contact"}><span aria-hidden="true">↗</span>{english ? "Contact" : "Kontak"}</Link>
      </nav>
    </>
  );
}
