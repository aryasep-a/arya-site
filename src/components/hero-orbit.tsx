export function HeroOrbit() {
  return (
    <div className="hero-demo-card" data-hero-demo aria-label="Live demo Kawi-100M">
      <div className="hero-demo-bar">
        <span className="hero-demo-dot" aria-hidden="true" />
        <span>KAWI-100M / LIVE DEMO</span>
        <a
          className="hero-demo-link"
          href="https://huggingface.co/spaces/KawiLM/kawi-demo"
          target="_blank"
          rel="noreferrer"
        >
          fullscreen ↗
        </a>
      </div>
      <iframe
        className="hero-demo-frame"
        src="https://kawilm-kawi-demo.static.hf.space"
        title="Live demo Kawi-100M — LLM berjalan di browser"
        loading="lazy"
      />
      <div className="hero-demo-foot">
        <span>100% FROM SCRATCH</span>
        <span>RUNS IN-BROWSER</span>
        <span>BILINGUAL ID/EN</span>
      </div>
    </div>
  );
}
