export function HeroOrbit() {
  return (
    <div className="hero-orbit-wrap" data-hero-orbit role="img" aria-label="A polished dimensional cartoon developer character waving beside a glowing code cube">
      <div className="orbit-scene mascot-scene" data-3d-object>
        <div className="mascot-glow" />
        <svg className="mascot-character" viewBox="0 0 420 470" aria-hidden="true">
          <defs>
            <radialGradient id="skin3d" cx="32%" cy="22%" r="78%"><stop stopColor="#fff0df"/><stop offset=".58" stopColor="#f5c6a7"/><stop offset="1" stopColor="#c98572"/></radialGradient>
            <linearGradient id="hair3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#52627e"/><stop offset=".42" stopColor="#202b43"/><stop offset="1" stopColor="#101827"/></linearGradient>
            <linearGradient id="hood3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b4c7e3"/><stop offset=".48" stopColor="#647fa8"/><stop offset="1" stopColor="#354d70"/></linearGradient>
            <linearGradient id="pants3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#39445b"/><stop offset="1" stopColor="#171f2d"/></linearGradient>
            <linearGradient id="shoe3d" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#c9d3df"/></linearGradient>
            <linearGradient id="cube3d" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9f4ff"/><stop offset=".5" stopColor="#70bde9"/><stop offset="1" stopColor="#3c6caa"/></linearGradient>
            <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%"><feGaussianBlur stdDeviation="12"/></filter>
          </defs>
          <ellipse cx="207" cy="443" rx="120" ry="17" fill="#293b58" opacity=".18" filter="url(#softShadow)"/>
          <path d="M149 292 Q120 329 130 397 L178 418 L258 418 L296 394 Q305 327 271 291Z" fill="url(#pants3d)" stroke="#202c40" strokeWidth="4"/>
          <path d="M157 338 L185 342 L177 400 L145 393Z M245 342 L274 333 L285 391 L255 401Z" fill="#56647c" opacity=".48"/>
          <path d="M147 398 Q126 405 117 426 Q112 441 141 445 L193 445 Q207 441 196 425 L178 403Z" fill="url(#shoe3d)" stroke="#a9b6c7" strokeWidth="4"/>
          <path d="M233 404 Q220 423 224 438 Q231 448 262 445 L309 441 Q325 435 310 419 L276 397Z" fill="url(#shoe3d)" stroke="#a9b6c7" strokeWidth="4"/>
          <path d="M143 433 Q166 439 195 434 M230 435 Q269 442 309 431" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85"/>
          <path d="M146 285 Q120 304 104 339 Q94 358 111 373 L151 389 Q168 390 176 369 L194 320Z" fill="url(#hood3d)" stroke="#3d567a" strokeWidth="5"/>
          <path d="M262 288 Q294 299 306 327 L328 286" fill="none" stroke="url(#hood3d)" strokeWidth="38" strokeLinecap="round"/>
          <g className="mascot-wave-arm">
            <path d="M310 304 Q326 267 337 228" fill="none" stroke="url(#hood3d)" strokeWidth="34" strokeLinecap="round"/>
            <path d="M335 235 Q315 224 318 205 Q320 190 331 188 Q331 169 345 168 Q360 168 361 188 Q376 183 382 196 Q387 210 371 223 Q355 238 335 235Z" fill="url(#skin3d)" stroke="#c88a78" strokeWidth="3"/>
            <path d="M333 193 Q330 181 337 175 M350 190 Q350 177 358 174" fill="none" stroke="#ffe6d5" strokeWidth="5" strokeLinecap="round"/>
          </g>
          <path d="M153 302 Q128 310 115 291" fill="none" stroke="url(#hood3d)" strokeWidth="31" strokeLinecap="round"/>
          <path d="M115 291 Q95 285 92 268" fill="none" stroke="url(#skin3d)" strokeWidth="25" strokeLinecap="round"/>
          <path d="M138 272 Q125 291 134 335 Q145 357 179 364 L258 364 Q289 353 292 326 Q295 290 271 270Z" fill="url(#hood3d)" stroke="#405a7f" strokeWidth="5"/>
          <path d="M167 287 Q210 323 257 286" fill="none" stroke="#e5edf8" strokeWidth="8" strokeLinecap="round" opacity=".8"/>
          <path d="M186 318 L186 354 M235 318 L235 354" stroke="#dbe7f5" strokeWidth="5" strokeLinecap="round" opacity=".8"/>
          <path d="M165 340 Q210 359 258 340" fill="none" stroke="#3f5c82" strokeWidth="5" opacity=".65"/>
          <path d="M154 111 Q146 46 210 34 Q291 28 303 105 L293 191 L151 189Z" fill="url(#hair3d)"/>
          <path d="M150 137 Q150 79 207 69 Q271 57 297 117 L291 211 Q282 255 225 263 Q169 259 151 211Z" fill="url(#skin3d)" stroke="#d99a83" strokeWidth="3"/>
          <ellipse cx="170" cy="220" rx="18" ry="9" fill="#e88f91" opacity=".34"/>
          <ellipse cx="276" cy="220" rx="18" ry="9" fill="#e88f91" opacity=".34"/>
          <path d="M174 176 Q190 160 207 175 M239 175 Q256 158 273 174" fill="none" stroke="#394054" strokeWidth="7" strokeLinecap="round"/>
          <ellipse cx="193" cy="191" rx="10" ry="14" fill="#26354d"/><ellipse cx="256" cy="191" rx="10" ry="14" fill="#26354d"/>
          <ellipse cx="196" cy="186" rx="4" ry="5" fill="#fff"/><ellipse cx="259" cy="186" rx="4" ry="5" fill="#fff"/>
          <path d="M211 233 Q224 246 239 232" fill="none" stroke="#a95f63" strokeWidth="5" strokeLinecap="round"/>
          <path d="M145 147 Q127 79 177 39 Q219 4 272 33 Q323 61 304 148 Q289 118 267 94 Q232 126 199 108 Q181 140 145 147Z" fill="url(#hair3d)" stroke="#172235" strokeWidth="4"/>
          <path d="M169 76 Q213 28 265 49" fill="none" stroke="#8493ad" strokeWidth="11" strokeLinecap="round" opacity=".55"/>
          <path d="M302 116 Q318 91 309 73" fill="none" stroke="#a9bad5" strokeWidth="5" strokeLinecap="round" opacity=".6"/>
          <g transform="translate(324 280)">
            <path d="M0 24 L43 0 L87 24 L44 49Z" fill="#e9f8ff" opacity=".9"/>
            <path d="M0 24 L44 49 L44 98 L0 73Z" fill="#6ca9d5"/>
            <path d="M44 49 L87 24 L87 73 L44 98Z" fill="url(#cube3d)"/>
            <path d="M0 24 L43 0 L87 24 L44 49Z" fill="#d8f3ff" stroke="#fff" strokeWidth="3"/>
            <path d="M22 43 L13 51 L22 59 M64 43 L73 51 L64 59 M36 62 L50 40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <path d="M87 163 l8 15 15 8 -15 8 -8 15 -8 -15 -15 -8 15 -8Z" fill="#e6bd78"/>
          <path d="M351 138 l6 11 11 6 -11 6 -6 11 -6 -11 -11 -6 11 -6Z" fill="#e6bd78"/>
        </svg>
      </div>
      <div className="orbit-caption"><span>ARYA / DIGITAL CREATOR</span><span>BUILDING WITH CURIOSITY</span></div>
    </div>
  );
}
