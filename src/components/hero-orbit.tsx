export function HeroOrbit() {
  return (
    <div className="hero-orbit-wrap" data-hero-orbit role="img" aria-label="A polished 3D cartoon developer mascot waving and holding a glowing code cube">
      <div className="orbit-scene mascot-scene" data-3d-object>
        <div className="mascot-glow" aria-hidden="true" />
        <img
          className="mascot-character"
          src="/images/arya-3d-mascot.webp"
          alt=""
          width="420"
          height="560"
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="orbit-caption"><span>ARYA / DIGITAL CREATOR</span><span>BUILDING WITH CURIOSITY</span></div>
    </div>
  );
}
