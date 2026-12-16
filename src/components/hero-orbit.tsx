import Image from "next/image";

export function HeroOrbit() {
  return (
    <div
      className="hero-orbit-wrap"
      data-hero-orbit
      role="img"
      aria-label="A 3D chibi boy cuddling a fluffy white kitten"
    >
      <div className="hero-companion-glow" aria-hidden="true" />
      <span className="hero-companion-sparkle hero-companion-sparkle-left" aria-hidden="true">✦</span>
      <Image
        src="/images/arya-companion.webp"
        alt=""
        aria-hidden="true"
        width={384}
        height={384}
        priority
        unoptimized
        className="hero-companion-image"
      />
      <span className="hero-companion-sparkle hero-companion-sparkle-right" aria-hidden="true">✧</span>
      <div className="orbit-caption">
        <span>ARYA / LITTLE COMPANION</span>
        <span>BUILDING WITH CURIOSITY</span>
      </div>
    </div>
  );
}
