import Link from "next/link";

export function SiteHeader({ locale = "id" }: { locale?: "id" | "en" }) {
  const english = locale === "en";
  return (
    <>
      <header className="site-header">
        <Link className="brand-mark" href={english ? "/en" : "/"} aria-label="Arya home">arya<span>.</span></Link>
        <nav className="desktop-nav" aria-label={english ? "Main navigation" : "Navigasi utama"}>
          <a href={english ? "/en#work" : "/#work"}>{english ? "Work" : "Karya"}</a>
          <a href={english ? "/en#about" : "/#about"}>{english ? "About" : "Tentang"}</a>
          <a href={english ? "/en#contact" : "/#contact"}>{english ? "Contact" : "Kontak"}</a>
        </nav>
        <div className="header-right">
          <span className="availability-pill"><i /> {english ? "AVAILABLE" : "TERBUKA"}</span>
          <div className="language-switch" aria-label="Language">
            <Link href="/" aria-current={!english ? "page" : undefined}>ID</Link>
            <Link href="/en" aria-current={english ? "page" : undefined}>EN</Link>
          </div>
        </div>
      </header>
      <nav className="mobile-dock" aria-label={english ? "Quick navigation" : "Navigasi cepat"}>
        <Link href={english ? "/en#top" : "/#top"}><span aria-hidden="true">⌂</span>{english ? "Home" : "Home"}</Link>
        <Link href={english ? "/en#work" : "/#work"}><span aria-hidden="true">▦</span>{english ? "Work" : "Karya"}</Link>
        <Link href={english ? "/en#contact" : "/#contact"}><span aria-hidden="true">↗</span>{english ? "Contact" : "Kontak"}</Link>
      </nav>
    </>
  );
}
