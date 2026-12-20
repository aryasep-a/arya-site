import Link from "next/link";

export function HeroOrbit() {
  return (
    <Link
      className="hero-demo-card"
      href="/kawi-demo"
      data-hero-demo
      aria-label="Buka live demo Kawi-100M"
    >
      <div className="hero-demo-bar">
        <span className="hero-demo-dot" aria-hidden="true" />
        <span data-hero-orbit aria-hidden="true" />
        <span>KAWI-100M / LIVE DEMO</span>
        <span className="hero-demo-link">buka ↗</span>
      </div>
      <div className="hero-demo-body">
        <p className="hero-demo-title">Coba langsung di browser</p>
        <p className="hero-demo-desc">
          Instruct v1.0.0 (eksperimental) &amp; Base v0.5.0 — 100% from scratch,
          berjalan in-browser tanpa server.
        </p>
      </div>
      <div className="hero-demo-foot">
        <span>100% FROM SCRATCH</span>
        <span>RUNS IN-BROWSER</span>
        <span>BILINGUAL ID/EN</span>
      </div>
    </Link>
  );
}
