// Custom React-inspired orbital architecture visual for the Home hero

function HeroVisual() {
  return (
    <div className="hero-visual-card" aria-label="REACT STUDIO Architecture Graphic">
      <svg
        className="hero-visual-svg"
        viewBox="0 0 400 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="studioCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#818CF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle technical grid */}
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          <line x1="40" y1="30" x2="40" y2="300" />
          <line x1="120" y1="30" x2="120" y2="300" />
          <line x1="200" y1="30" x2="200" y2="300" />
          <line x1="280" y1="30" x2="280" y2="300" />
          <line x1="360" y1="30" x2="360" y2="300" />
          <line x1="20" y1="75" x2="380" y2="75" />
          <line x1="20" y1="165" x2="380" y2="165" />
          <line x1="20" y1="255" x2="380" y2="255" />
        </g>

        {/* Core energy halo */}
        <circle cx="200" cy="165" r="88" fill="url(#studioCore)" />

        {/* Animated React orbital rings */}
        <g className="orbit-spin">
          <ellipse
            cx="200"
            cy="165"
            rx="126"
            ry="46"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeOpacity="0.8"
            transform="rotate(-28 200 165)"
          />
          <ellipse
            cx="200"
            cy="165"
            rx="126"
            ry="46"
            stroke="#818CF8"
            strokeWidth="2"
            strokeOpacity="0.75"
            transform="rotate(28 200 165)"
          />
        </g>
        <g className="orbit-spin-reverse">
          <ellipse
            cx="200"
            cy="165"
            rx="126"
            ry="46"
            stroke="#34D399"
            strokeWidth="1.8"
            strokeOpacity="0.65"
            transform="rotate(90 200 165)"
          />
        </g>

        {/* Central nucleus */}
        <circle cx="200" cy="165" r="16" fill="#22D3EE" />
        <circle cx="200" cy="165" r="24" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="2" />

        {/* Three App Nodes */}
        <g>
          <rect x="20" y="28" width="124" height="44" rx="10" fill="#0F172A" stroke="#22D3EE" strokeOpacity="0.55" />
          <circle cx="36" cy="50" r="5" fill="#22D3EE" />
          <text x="49" y="47" fill="#F8FAFC" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">
            CineScope
          </text>
          <text x="49" y="61" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
            API · Fetch
          </text>
        </g>

        <g>
          <rect x="256" y="28" width="124" height="44" rx="10" fill="#0F172A" stroke="#818CF8" strokeOpacity="0.55" />
          <circle cx="272" cy="50" r="5" fill="#818CF8" />
          <text x="285" y="47" fill="#F8FAFC" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">
            TechCart
          </text>
          <text x="285" y="61" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
            Cart · Reduce
          </text>
        </g>

        <g>
          <rect x="134" y="264" width="132" height="44" rx="10" fill="#0F172A" stroke="#34D399" strokeOpacity="0.55" />
          <circle cx="150" cy="286" r="5" fill="#34D399" />
          <text x="163" y="283" fill="#F8FAFC" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700">
            FocusFlow
          </text>
          <text x="163" y="297" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="9">
            State · Storage
          </text>
        </g>
      </svg>
    </div>
  );
}

export default HeroVisual;
