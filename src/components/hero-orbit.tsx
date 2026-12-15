export function HeroOrbit() {
  return (
    <div className="hero-orbit-wrap" data-hero-orbit role="img" aria-label="A cute, gently animated 3D anime-style mascot">
      <div className="orbit-scene mascot-scene" data-3d-object>
        <div className="mascot-glow" />
        <svg className="mascot-character" viewBox="0 0 260 280" aria-hidden="true">
          <defs>
            <radialGradient id="skin" cx="35%" cy="25%" r="75%">
              <stop offset="0" stopColor="#ffe8d7" />
              <stop offset="1" stopColor="#e9a98e" />
            </radialGradient>
            <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#56617c" />
              <stop offset="1" stopColor="#202a40" />
            </linearGradient>
            <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#b8c9e2" />
              <stop offset="1" stopColor="#7188ad" />
            </linearGradient>
            <linearGradient id="shoe" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#cbd5e3" />
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="258" rx="68" ry="12" fill="#657b9c" opacity=".16" />
          <g className="mascot-body">
            <path d="M91 184 Q74 204 82 239 Q86 251 110 248 L150 248 Q174 251 178 237 Q184 204 165 184Z" fill="url(#hoodie)" stroke="#647b9f" strokeWidth="3" />
            <path d="M105 191 Q130 211 155 191" fill="none" stroke="#e8eef7" strokeWidth="5" strokeLinecap="round" />
            <path d="M121 209 L121 239 M139 209 L139 239" stroke="#e8eef7" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            <path d="M92 231 Q72 236 69 250 Q68 260 96 260 L116 257 L112 246Z" fill="url(#shoe)" stroke="#aab8cc" strokeWidth="2" />
            <path d="M145 246 L151 257 L175 260 Q193 260 190 250 Q186 237 166 231Z" fill="url(#shoe)" stroke="#aab8cc" strokeWidth="2" />
            <g className="mascot-wave-arm">
              <path d="M165 199 Q185 193 190 174 L198 145" fill="none" stroke="#7188ad" strokeWidth="18" strokeLinecap="round" />
              <path d="M198 151 Q186 140 191 128 Q197 116 207 125 Q213 109 224 117 Q234 125 223 138 Q214 151 198 151Z" fill="url(#skin)" stroke="#d9957d" strokeWidth="2" />
              <path d="M202 127 L199 116 M214 124 L217 112" stroke="#d9957d" strokeWidth="3" strokeLinecap="round" />
            </g>
            <path d="M94 200 Q75 198 69 180" fill="none" stroke="#7188ad" strokeWidth="17" strokeLinecap="round" />
            <path d="M69 180 Q57 177 58 165" fill="none" stroke="url(#skin)" strokeWidth="13" strokeLinecap="round" />
            <path d="M95 100 Q87 58 126 48 Q174 40 181 91 L172 139 L94 137Z" fill="url(#hair)" />
            <path d="M84 108 Q80 68 107 57 Q95 85 117 88 Q137 65 153 57 Q151 79 180 83 Q191 113 174 149 L91 149Z" fill="url(#skin)" stroke="#d9957d" strokeWidth="2" />
            <path d="M84 111 Q73 69 110 47 Q139 25 168 47 Q192 64 181 111 Q168 91 157 79 Q137 99 113 91 Q104 107 84 111Z" fill="url(#hair)" />
            <path d="M105 70 Q122 43 150 48" fill="none" stroke="#8793ad" strokeWidth="6" strokeLinecap="round" opacity=".65" />
            <path d="M104 119 Q113 109 122 119 M146 119 Q155 109 164 119" fill="none" stroke="#493d48" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="114" cy="130" rx="5" ry="7" fill="#39445d" />
            <ellipse cx="154" cy="130" rx="5" ry="7" fill="#39445d" />
            <circle cx="116" cy="127" r="2" fill="#fff" />
            <circle cx="156" cy="127" r="2" fill="#fff" />
            <ellipse cx="99" cy="139" rx="9" ry="4" fill="#e98f91" opacity=".55" />
            <ellipse cx="169" cy="139" rx="9" ry="4" fill="#e98f91" opacity=".55" />
            <path d="M126 148 Q134 157 143 148" fill="none" stroke="#b96f6c" strokeWidth="3" strokeLinecap="round" />
            <path d="M104 173 Q130 184 156 173" fill="none" stroke="#e9a98e" strokeWidth="7" strokeLinecap="round" />
          </g>
          <path d="M80 82 Q68 66 80 55" fill="none" stroke="#a9bad5" strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <path d="M185 91 Q198 79 194 65" fill="none" stroke="#a9bad5" strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <path d="M48 119 l4 8 8 4 -8 4 -4 8 -4 -8 -8 -4 8 -4Z" fill="#d4b77e" />
          <path d="M211 184 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3Z" fill="#d4b77e" />
        </svg>
      </div>
      <div className="orbit-caption"><span>ARYA / LITTLE COMPANION</span><span>MADE TO MOVE</span></div>
    </div>
  );
}
