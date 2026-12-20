import Link from "next/link";

export function HeroOrbit({ locale = "id" }: { locale?: "id" | "en" }) {
  const english = locale === "en";
  return (
    <Link
      className="hero-demo-card"
      href="/kawi-demo"
      data-hero-demo
      aria-label={english ? "Open the Kawi-100M live demo" : "Buka live demo Kawi-100M"}
    >
      <div className="hero-demo-bar">
        <span className="hero-demo-dot" aria-hidden="true" />
        <span data-hero-orbit aria-hidden="true" />
        <span>KAWI-100M / {english ? "LIVE DEMO" : "DEMO LANGSUNG"}</span>
        <span className="hero-demo-link">{english ? "open ↗" : "buka ↗"}</span>
      </div>
      <div className="hero-demo-body">
        <p className="hero-demo-title">{english ? "Chat with the model" : "Coba chat dengan model"}</p>
        <p className="hero-demo-desc">
          {english
            ? "Instruct v1.0.0 (experimental) — 100% from scratch, running via the server demo (browser fallback), no downloads."
            : "Instruct v1.0.0 (eksperimental) — 100% dibangun dari nol, berjalan via server demo (fallback di browser), tanpa unduhan."}
        </p>
      </div>
      <div className="hero-demo-foot">
        <span>{english ? "100% FROM SCRATCH" : "100% DARI NOL"}</span>
        <span>{english ? "API SERVER" : "SERVER API"}</span>
        <span>BILINGUAL ID/EN</span>
      </div>
    </Link>
  );
}
