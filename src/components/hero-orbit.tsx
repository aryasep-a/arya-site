export function HeroOrbit() {
  return (
    <div className="hero-orbit-wrap pixel-companion-wrap" data-hero-orbit role="img" aria-label="An animated pixel-art cat companion blinking, swishing its tail, and occasionally scratching its ear">
      <div className="pixel-stage">
        <div className="pixel-halo" aria-hidden="true" />
        <svg className="pixel-cat" viewBox="0 0 320 300" role="presentation" aria-hidden="true" shapeRendering="crispEdges">
          <g className="pixel-sparkles" fill="#d7a85e">
            <rect x="42" y="82" width="8" height="24"/><rect x="34" y="90" width="24" height="8"/>
            <rect x="267" y="56" width="8" height="24"/><rect x="259" y="64" width="24" height="8"/>
            <rect x="250" y="194" width="6" height="18"/><rect x="244" y="200" width="18" height="6"/>
          </g>
          <g className="pixel-tail">
            <rect x="216" y="176" width="18" height="18" fill="#283346"/>
            <rect x="230" y="158" width="18" height="24" fill="#283346"/>
            <rect x="238" y="136" width="18" height="28" fill="#283346"/>
            <rect x="230" y="120" width="24" height="18" fill="#283346"/>
            <rect x="214" y="112" width="22" height="16" fill="#283346"/>
            <rect x="222" y="164" width="10" height="10" fill="#718096"/>
          </g>
          <ellipse cx="158" cy="262" rx="91" ry="12" fill="#263247" opacity=".12"/>
          <g className="pixel-body">
            <rect x="95" y="178" width="128" height="64" fill="#35445a"/>
            <rect x="83" y="194" width="152" height="42" fill="#35445a"/>
            <rect x="103" y="170" width="112" height="74" fill="#e8e1d4"/>
            <rect x="91" y="188" width="136" height="50" fill="#e8e1d4"/>
            <rect x="105" y="224" width="24" height="22" fill="#d7cbbb"/>
            <rect x="191" y="224" width="24" height="22" fill="#d7cbbb"/>
            <rect x="126" y="238" width="62" height="12" fill="#283346"/>
            <rect x="135" y="234" width="44" height="8" fill="#d7a85e"/>
            <rect x="104" y="246" width="34" height="10" fill="#35445a"/>
            <rect x="180" y="246" width="34" height="10" fill="#35445a"/>
          </g>
          <g className="pixel-head">
            <rect x="91" y="70" width="138" height="112" fill="#283346"/>
            <rect x="79" y="88" width="162" height="76" fill="#283346"/>
            <path d="M91 104 V54 H111 V72 H131 V86 H109 V104Z" fill="#283346"/>
            <path d="M189 86 H211 V70 H229 V54 H247 V108 H227 V96 H209 V108Z" fill="#283346"/>
            <rect x="91" y="88" width="138" height="84" fill="#f0e7d8"/>
            <rect x="79" y="106" width="162" height="48" fill="#f0e7d8"/>
            <rect x="99" y="70" width="20" height="18" fill="#d7a85e"/>
            <rect x="207" y="70" width="20" height="18" fill="#d7a85e"/>
            <rect x="111" y="92" width="98" height="10" fill="#f0e7d8"/>
            <rect x="103" y="152" width="122" height="20" fill="#e3d6c5"/>
            <rect x="119" y="124" width="16" height="22" fill="#283346"/>
            <rect x="185" y="124" width="16" height="22" fill="#283346"/>
            <g fill="#fff">
              <rect x="123" y="126" width="5" height="6"/>
              <rect x="189" y="126" width="5" height="6"/>
            </g>
            <g className="pixel-eyes">
              <rect x="119" y="121" width="18" height="25" fill="#283346"/>
              <rect x="183" y="121" width="18" height="25" fill="#283346"/>
              <rect x="124" y="124" width="6" height="7" fill="#fff"/>
              <rect x="188" y="124" width="6" height="7" fill="#fff"/>
            </g>
            <rect x="151" y="148" width="12" height="8" fill="#c98278"/>
            <rect x="143" y="158" width="8" height="5" fill="#8e5c5a"/>
            <rect x="163" y="158" width="8" height="5" fill="#8e5c5a"/>
            <rect x="96" y="150" width="12" height="10" fill="#e4a39a" opacity=".7"/>
            <rect x="212" y="150" width="12" height="10" fill="#e4a39a" opacity=".7"/>
          </g>
          <g className="pixel-scratch-paw">
            <rect x="206" y="184" width="22" height="24" fill="#f0e7d8"/>
            <rect x="214" y="174" width="22" height="20" fill="#f0e7d8"/>
            <rect x="218" y="166" width="18" height="12" fill="#d7a85e"/>
            <rect x="224" y="160" width="8" height="8" fill="#283346"/>
          </g>
          <g className="pixel-paw">
            <rect x="87" y="210" width="28" height="22" fill="#f0e7d8"/>
            <rect x="79" y="202" width="18" height="18" fill="#f0e7d8"/>
            <rect x="91" y="230" width="30" height="8" fill="#d7cbbb"/>
          </g>
          <g fill="#6b8198">
            <rect x="109" y="176" width="102" height="8"/>
            <rect x="101" y="184" width="8" height="12"/>
          </g>
        </svg>
        <div className="pixel-platform" aria-hidden="true"><span /><span /><span /></div>
      </div>
      <div className="orbit-caption"><span>ARYA / LITTLE COMPANION</span><span>PIXEL FRIEND ONLINE</span></div>
    </div>
  );
}
