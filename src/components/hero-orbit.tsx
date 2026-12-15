export function HeroOrbit() {
  return (
    <div className="hero-orbit-wrap" data-hero-orbit role="img" aria-label="Abstract three-dimensional model diagram">
      <div className="orbit-scene" data-3d-object>
        <div className="orbit-halo orbit-halo--one" />
        <div className="orbit-halo orbit-halo--two" />
        <div className="orbit-core"><span>K</span></div>
        <div className="orbit-node orbit-node--one" />
        <div className="orbit-node orbit-node--two" />
        <div className="orbit-node orbit-node--three" />
      </div>
      <div className="orbit-caption"><span>KAWI / 100M EXPERIMENT</span><span>FROM-SCRATCH MODEL</span></div>
    </div>
  );
}
