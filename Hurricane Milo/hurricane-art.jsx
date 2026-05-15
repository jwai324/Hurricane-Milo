// Hurricane Milo — Chapter cover art (SVG)
// Each kind matches a meta entry. All draw at 100% of their container.
const ChapterArt = ({ kind }) => {
  const v = "0 0 400 280";
  const common = { viewBox: v, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice" };

  switch (kind) {
    // 1. Sunny day in Palomaglade
    case "sunny": return (
      <svg {...common}>
        <defs>
          <linearGradient id="sky-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8d4f5"/><stop offset="1" stopColor="#fde9b6"/>
          </linearGradient>
          <radialGradient id="sun-1" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fff5c2"/><stop offset=".5" stopColor="#ffd66a"/><stop offset="1" stopColor="#ffb244" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky-1)"/>
        <circle cx="320" cy="80" r="80" fill="url(#sun-1)"/>
        <circle cx="320" cy="80" r="28" fill="#fff7d4"/>
        {/* Palms */}
        <g stroke="#1a3a2a" strokeWidth="3" fill="none">
          <path d="M40 280 Q44 220 46 170" />
          <path d="M380 280 Q376 230 372 190" />
        </g>
        <g fill="#2d5a3f">
          <path d="M46 170 Q20 150 8 158 Q24 168 46 170 Z"/>
          <path d="M46 170 Q72 148 90 154 Q70 170 46 170 Z"/>
          <path d="M46 170 Q44 140 32 124 Q40 154 46 170 Z"/>
          <path d="M46 170 Q60 142 76 130 Q60 158 46 170 Z"/>
          <path d="M372 190 Q346 168 332 174 Q352 188 372 190 Z"/>
          <path d="M372 190 Q396 168 396 152 Q380 178 372 190 Z"/>
          <path d="M372 190 Q374 158 388 142 Q380 174 372 190 Z"/>
        </g>
        {/* Ground line */}
        <rect y="240" width="400" height="40" fill="#3a3a48"/>
        <rect y="240" width="400" height="3" fill="#1a1a24"/>
        {/* Tiny karts */}
        <g>
          <rect x="120" y="246" width="22" height="10" rx="2" fill="#ff8c3a"/>
          <circle cx="125" cy="258" r="3" fill="#0a0a0a"/><circle cx="139" cy="258" r="3" fill="#0a0a0a"/>
          <rect x="156" y="248" width="20" height="9" rx="2" fill="#1a1a24"/>
          <circle cx="160" cy="259" r="3" fill="#0a0a0a"/><circle cx="173" cy="259" r="3" fill="#0a0a0a"/>
          <rect x="190" y="247" width="20" height="9" rx="2" fill="#5fb7d6"/>
          <circle cx="194" cy="259" r="3" fill="#0a0a0a"/><circle cx="207" cy="259" r="3" fill="#0a0a0a"/>
          <rect x="224" y="249" width="16" height="8" rx="2" fill="#e0473a"/>
          <circle cx="227" cy="259" r="2.5" fill="#0a0a0a"/><circle cx="237" cy="259" r="2.5" fill="#0a0a0a"/>
          <rect x="252" y="249" width="16" height="8" rx="2" fill="#ffd966"/>
          <circle cx="255" cy="259" r="2.5" fill="#0a0a0a"/><circle cx="265" cy="259" r="2.5" fill="#0a0a0a"/>
          <rect x="280" y="249" width="16" height="8" rx="2" fill="#5fb866"/>
          <circle cx="283" cy="259" r="2.5" fill="#0a0a0a"/><circle cx="293" cy="259" r="2.5" fill="#0a0a0a"/>
        </g>
        {/* Tiny dog */}
        <g fill="#d8a06a"><ellipse cx="225" cy="240" rx="7" ry="3"/><circle cx="232" cy="237" r="3"/></g>
      </svg>
    );

    // 2. Race day — track with darkening sky
    case "track": return (
      <svg {...common}>
        <defs>
          <linearGradient id="sky-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5e7a8f"/><stop offset=".5" stopColor="#7e9bb0"/><stop offset="1" stopColor="#c8b896"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#sky-2)"/>
        {/* Dark cloud band approaching */}
        <g fill="#2c3540" opacity=".75">
          <ellipse cx="80" cy="60" rx="90" ry="28"/>
          <ellipse cx="200" cy="50" rx="120" ry="32"/>
          <ellipse cx="340" cy="65" rx="80" ry="26"/>
        </g>
        <g fill="#1a2028" opacity=".5">
          <ellipse cx="120" cy="75" rx="100" ry="20"/>
          <ellipse cx="280" cy="80" rx="110" ry="22"/>
        </g>
        {/* Track */}
        <ellipse cx="200" cy="220" rx="170" ry="44" fill="#2d2d35"/>
        <ellipse cx="200" cy="220" rx="160" ry="36" fill="#3a3a48"/>
        <ellipse cx="200" cy="220" rx="120" ry="22" fill="#5a5a68"/>
        <ellipse cx="200" cy="220" rx="110" ry="14" fill="#3a3a48"/>
        {/* Karts on track */}
        <g>
          <rect x="180" y="180" width="24" height="11" rx="2" fill="#ff8c3a"/>
          <circle cx="185" cy="193" r="3" fill="#0a0a0a"/><circle cx="200" cy="193" r="3" fill="#0a0a0a"/>
          <rect x="240" y="195" width="22" height="10" rx="2" fill="#1a1a24"/>
          <circle cx="244" cy="207" r="3" fill="#0a0a0a"/><circle cx="258" cy="207" r="3" fill="#0a0a0a"/>
          <rect x="100" y="200" width="22" height="10" rx="2" fill="#5fb7d6"/>
          <circle cx="104" cy="212" r="3" fill="#0a0a0a"/><circle cx="118" cy="212" r="3" fill="#0a0a0a"/>
        </g>
        {/* Wind streaks */}
        <g stroke="#fff" strokeWidth="1.5" opacity=".4" fill="none">
          <path d="M30 110 q40 -8 70 0"/>
          <path d="M280 130 q40 -10 70 0"/>
          <path d="M50 150 q60 -5 110 0"/>
        </g>
      </svg>
    );

    // 3. Tropical Storm to Hurricane — radar swirl
    case "swirl": return (
      <svg {...common}>
        <defs>
          <radialGradient id="rad-3" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#1a1a24" stopOpacity="0"/>
            <stop offset=".25" stopColor="#5fb7d6" stopOpacity=".4"/>
            <stop offset=".5" stopColor="#9d7fff" stopOpacity=".7"/>
            <stop offset=".75" stopColor="#e0473a" stopOpacity=".55"/>
            <stop offset="1" stopColor="#1a1a24" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="#0a1424"/>
        {/* Land outline (gulf coast hint) */}
        <path d="M0 240 L80 240 L100 220 L130 230 L160 220 L200 230 L240 220 L300 230 L340 220 L400 230 L400 280 L0 280 Z" fill="#162032"/>
        {/* Radar rings */}
        <g fill="none" stroke="#3d4a5e" strokeWidth="1">
          <circle cx="200" cy="140" r="40"/>
          <circle cx="200" cy="140" r="70"/>
          <circle cx="200" cy="140" r="100"/>
          <circle cx="200" cy="140" r="130"/>
        </g>
        {/* Spinning storm body */}
        <g transform="translate(200 140)">
          <circle r="120" fill="url(#rad-3)"/>
          <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85">
            <path d="M0 -90 Q-40 -85 -68 -55 Q-90 -25 -85 8 Q-78 35 -55 50"/>
            <path d="M0 90 Q40 85 68 55 Q90 25 85 -8 Q78 -35 55 -50"/>
          </g>
          <g fill="none" stroke="#5fb7d6" strokeWidth="2" opacity=".6">
            <path d="M0 -60 Q-25 -55 -45 -35 Q-58 -15 -55 5"/>
            <path d="M0 60 Q25 55 45 35 Q58 15 55 -5"/>
          </g>
          <circle r="10" fill="#0a1424" stroke="#fff" strokeWidth="1.5"/>
        </g>
        {/* Crosshair */}
        <g stroke="#3d4a5e" strokeWidth="1">
          <line x1="0" y1="140" x2="80" y2="140"/>
          <line x1="320" y1="140" x2="400" y2="140"/>
          <line x1="200" y1="0" x2="200" y2="20"/>
        </g>
      </svg>
    );

    // 4. Phone Call from Mom — silhouette house, lightning
    case "phone": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#0d1018"/>
        {/* Cloud */}
        <g fill="#1f2630">
          <ellipse cx="100" cy="60" rx="80" ry="24"/>
          <ellipse cx="220" cy="48" rx="110" ry="30"/>
          <ellipse cx="330" cy="66" rx="90" ry="26"/>
        </g>
        {/* Lightning */}
        <path d="M210 70 L185 130 L205 130 L172 200 L210 140 L192 140 L220 78 Z" fill="#ffd966" opacity=".95"/>
        <path d="M210 70 L185 130 L205 130 L172 200 L210 140 L192 140 L220 78 Z" fill="none" stroke="#fff" strokeWidth="1" opacity=".7"/>
        {/* House silhouette */}
        <g fill="#16161e">
          <polygon points="120,200 200,150 280,200"/>
          <rect x="135" y="200" width="130" height="60"/>
          <rect x="180" y="220" width="40" height="40" fill="#3a2818"/>
          <rect x="148" y="210" width="20" height="20" fill="#ffd966"/>
          <rect x="232" y="210" width="20" height="20" fill="#ffd966"/>
        </g>
        {/* Rain */}
        <g stroke="#5fb7d6" strokeWidth="1.5" opacity=".55">
          <line x1="40" y1="120" x2="34" y2="160"/>
          <line x1="80" y1="100" x2="74" y2="140"/>
          <line x1="320" y1="110" x2="314" y2="150"/>
          <line x1="360" y1="130" x2="354" y2="170"/>
          <line x1="60" y1="160" x2="54" y2="200"/>
          <line x1="340" y1="170" x2="334" y2="210"/>
        </g>
      </svg>
    );

    // 5. Cat 5 — thrashing tree
    case "tree": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#10131c"/>
        {/* Sky streaks */}
        <g stroke="#3a4254" strokeWidth="6" opacity=".7" fill="none" strokeLinecap="round">
          <path d="M0 40 Q120 30 240 60"/>
          <path d="M40 80 Q160 60 280 90"/>
          <path d="M80 130 Q200 100 320 130"/>
          <path d="M120 180 Q240 150 360 180"/>
        </g>
        {/* Tree being bent */}
        <g>
          <path d="M200 280 Q180 200 140 130" stroke="#2a1f15" strokeWidth="14" fill="none" strokeLinecap="round"/>
          <path d="M150 140 Q130 120 100 110" stroke="#2a1f15" strokeWidth="6" fill="none" strokeLinecap="round"/>
          <path d="M160 130 Q150 100 130 80" stroke="#2a1f15" strokeWidth="5" fill="none" strokeLinecap="round"/>
          <path d="M140 130 Q110 130 80 140" stroke="#2a1f15" strokeWidth="5" fill="none" strokeLinecap="round"/>
          {/* Leaves blown sideways */}
          <g fill="#1f3528">
            <ellipse cx="120" cy="100" rx="22" ry="10" transform="rotate(-25 120 100)"/>
            <ellipse cx="80" cy="120" rx="20" ry="9" transform="rotate(-20 80 120)"/>
            <ellipse cx="100" cy="80" rx="18" ry="8" transform="rotate(-30 100 80)"/>
            <ellipse cx="60" cy="150" rx="16" ry="7" transform="rotate(-15 60 150)"/>
          </g>
        </g>
        {/* Sideways rain */}
        <g stroke="#7a99b8" strokeWidth="1.5" opacity=".5">
          <line x1="40" y1="60" x2="20" y2="68"/>
          <line x1="100" y1="40" x2="78" y2="52"/>
          <line x1="180" y1="60" x2="155" y2="76"/>
          <line x1="260" y1="50" x2="232" y2="65"/>
          <line x1="320" y1="80" x2="290" y2="98"/>
          <line x1="60" y1="180" x2="34" y2="200"/>
          <line x1="200" y1="200" x2="170" y2="220"/>
          <line x1="320" y1="180" x2="290" y2="200"/>
          <line x1="350" y1="220" x2="320" y2="240"/>
          <line x1="140" y1="220" x2="112" y2="240"/>
        </g>
        {/* Debris */}
        <g fill="#3a3a48">
          <rect x="270" y="160" width="14" height="6" transform="rotate(20 277 163)"/>
          <rect x="320" y="120" width="10" height="4" transform="rotate(-15 325 122)"/>
          <rect x="340" y="200" width="16" height="6" transform="rotate(35 348 203)"/>
        </g>
      </svg>
    );

    // 6. Cat 6 — overhead spiral
    case "spiral": return (
      <svg {...common}>
        <defs>
          <radialGradient id="rad-6" cx=".5" cy=".55" r=".55">
            <stop offset="0" stopColor="#0a0a14"/>
            <stop offset=".15" stopColor="#1a1a2e"/>
            <stop offset=".4" stopColor="#3d2c5e"/>
            <stop offset=".7" stopColor="#5e2d3d"/>
            <stop offset="1" stopColor="#0a0a14"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#rad-6)"/>
        <g transform="translate(200 140)">
          {/* Spiral arms — 6 of them */}
          <g fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7">
            <path d="M0 -10 Q-25 -25 -55 -20 Q-90 -10 -120 30"/>
            <path d="M10 0 Q25 25 20 55 Q10 90 -30 120"/>
            <path d="M0 10 Q25 25 55 20 Q90 10 120 -30"/>
            <path d="M-10 0 Q-25 -25 -20 -55 Q-10 -90 30 -120"/>
          </g>
          <g fill="none" stroke="#9d7fff" strokeWidth="3" opacity=".7">
            <path d="M0 -25 Q-20 -35 -45 -30 Q-70 -22 -90 0"/>
            <path d="M25 0 Q35 20 30 45 Q22 70 0 90"/>
            <path d="M0 25 Q20 35 45 30 Q70 22 90 0"/>
            <path d="M-25 0 Q-35 -20 -30 -45 Q-22 -70 0 -90"/>
          </g>
          {/* Eye */}
          <circle r="20" fill="#0a0a14"/>
          <circle r="14" fill="#1a1a2e"/>
          <circle r="6" fill="#5fb7d6" opacity=".4"/>
        </g>
        {/* "CAT 6" text */}
        <text x="200" y="262" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fill="#e0e8f5" letterSpacing="6" opacity=".7">CATEGORY 6</text>
      </svg>
    );

    // 7. Tornado
    case "tornado": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#0a0e18"/>
        {/* Massive cloud bank */}
        <g fill="#1a1e2e">
          <ellipse cx="80" cy="50" rx="90" ry="32"/>
          <ellipse cx="220" cy="40" rx="130" ry="36"/>
          <ellipse cx="350" cy="55" rx="100" ry="30"/>
          <ellipse cx="160" cy="80" rx="120" ry="22"/>
          <ellipse cx="320" cy="80" rx="100" ry="20"/>
        </g>
        {/* Tornado funnel */}
        <g>
          <path d="M170 80 L230 80 L240 130 L235 180 L220 220 L210 260 L195 280 L180 280 L168 240 L162 200 L160 150 Z" fill="#3a3340" opacity=".95"/>
          <path d="M180 90 L220 90 L228 130 L222 180 L210 220 L200 260" fill="none" stroke="#d8d2dc" strokeWidth="1.5" opacity=".55"/>
          <path d="M186 110 L214 110 L220 150 L214 190 L204 230" fill="none" stroke="#d8d2dc" strokeWidth="1" opacity=".4"/>
        </g>
        {/* Debris swirling */}
        <g fill="#2a2a35">
          <rect x="120" y="180" width="16" height="6" transform="rotate(25 128 183)"/>
          <rect x="260" y="160" width="14" height="5" transform="rotate(-30 267 163)"/>
          <rect x="100" y="230" width="20" height="7" transform="rotate(15 110 234)"/>
          <rect x="280" y="220" width="18" height="6" transform="rotate(-20 289 223)"/>
          <circle cx="60" cy="200" r="4"/>
          <circle cx="340" cy="190" r="3"/>
          <circle cx="80" cy="250" r="3"/>
        </g>
        {/* Ground */}
        <rect y="265" width="400" height="15" fill="#0a0a14"/>
      </svg>
    );

    // 8. Holding On — tarp window
    case "tarp": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#16182a"/>
        {/* Wall */}
        <rect x="40" y="40" width="320" height="220" fill="#3a3540"/>
        <rect x="40" y="40" width="320" height="3" fill="#1a1a24"/>
        {/* Window frame */}
        <rect x="100" y="80" width="200" height="140" fill="#1a1a24" stroke="#2a2a35" strokeWidth="6"/>
        {/* Plywood (bottom) */}
        <rect x="105" y="155" width="190" height="60" fill="#8a6a3a"/>
        <g stroke="#5a4220" strokeWidth="1" opacity=".5">
          <line x1="105" y1="170" x2="295" y2="170"/>
          <line x1="105" y1="190" x2="295" y2="190"/>
          <line x1="160" y1="155" x2="160" y2="215"/>
          <line x1="240" y1="155" x2="240" y2="215"/>
        </g>
        {/* Nails */}
        <g fill="#bbb">
          <circle cx="115" cy="162" r="2"/><circle cx="295" cy="162" r="2"/>
          <circle cx="115" cy="208" r="2"/><circle cx="295" cy="208" r="2"/>
        </g>
        {/* Tarp (top, billowing) */}
        <path d="M100 80 L300 80 L305 100 L295 120 L300 140 L100 145 L95 125 L105 105 Z" fill="#2d6fa8"/>
        <path d="M100 80 L300 80 L305 100 L295 120 L300 140 L100 145 L95 125 L105 105 Z" fill="none" stroke="#5fb7d6" strokeWidth="1" opacity=".6"/>
        {/* Duct tape edges */}
        <g fill="#7a7a82">
          <rect x="98" y="76" width="204" height="6"/>
          <rect x="98" y="148" width="204" height="6"/>
          <rect x="94" y="76" width="6" height="80"/>
          <rect x="300" y="76" width="6" height="80"/>
        </g>
        {/* Drip from ceiling */}
        <g fill="#5fb7d6" opacity=".75">
          <ellipse cx="200" cy="50" rx="2" ry="6"/>
          <ellipse cx="200" cy="65" rx="1.5" ry="4"/>
          <circle cx="200" cy="252" r="3"/>
        </g>
      </svg>
    );

    // 9. Rooftop — broken roof + sky
    case "rooftop": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#1a1c2e"/>
        {/* Sky */}
        <g fill="#2a2d44">
          <ellipse cx="80" cy="40" rx="80" ry="22"/>
          <ellipse cx="240" cy="30" rx="120" ry="26"/>
          <ellipse cx="350" cy="50" rx="80" ry="20"/>
        </g>
        {/* Lightning streak */}
        <path d="M260 30 L240 70 L255 70 L230 110 L260 80 L248 80 L270 38 Z" fill="#ffd966" opacity=".85"/>
        {/* Roof outline (broken) */}
        <g fill="#2a2230">
          <polygon points="60,260 60,200 130,140 200,140 220,160 200,180 220,200 280,200 340,260"/>
        </g>
        {/* Hole exposing rafters */}
        <g>
          <polygon points="200,140 220,160 200,180 220,200 280,200 280,140" fill="#0a0a14"/>
          <g stroke="#5a4a2a" strokeWidth="3">
            <line x1="220" y1="145" x2="220" y2="200"/>
            <line x1="240" y1="145" x2="240" y2="200"/>
            <line x1="260" y1="145" x2="260" y2="200"/>
          </g>
        </g>
        {/* Rain pouring through hole */}
        <g stroke="#5fb7d6" strokeWidth="2" opacity=".7">
          <line x1="225" y1="140" x2="222" y2="200"/>
          <line x1="245" y1="140" x2="242" y2="200"/>
          <line x1="265" y1="140" x2="262" y2="200"/>
          <line x1="235" y1="140" x2="232" y2="200"/>
          <line x1="255" y1="140" x2="252" y2="200"/>
        </g>
        {/* Puddle inside */}
        <ellipse cx="245" cy="270" rx="60" ry="6" fill="#2d4a6a"/>
        {/* Shingles flying */}
        <g fill="#1a1a24">
          <rect x="70" y="80" width="14" height="6" transform="rotate(20 77 83)"/>
          <rect x="120" y="50" width="12" height="5" transform="rotate(-15 126 52)"/>
          <rect x="320" y="90" width="14" height="6" transform="rotate(25 327 93)"/>
        </g>
      </svg>
    );

    // 10. Into the eye — calm circle ringed by clouds
    case "eye": return (
      <svg {...common}>
        <defs>
          <radialGradient id="eye-10" cx=".5" cy=".5" r=".4">
            <stop offset="0" stopColor="#d8c8a8"/>
            <stop offset=".5" stopColor="#a098b0"/>
            <stop offset=".85" stopColor="#3a3540"/>
            <stop offset="1" stopColor="#1a1a24"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="#0a0a14"/>
        {/* Eyewall ring */}
        <circle cx="200" cy="140" r="120" fill="url(#eye-10)"/>
        {/* Sweeping cloud lines around the ring */}
        <g fill="none" stroke="#0a0a14" strokeWidth="3" opacity=".6">
          <ellipse cx="200" cy="140" rx="115" ry="115" strokeDasharray="50 30" transform="rotate(20 200 140)"/>
          <ellipse cx="200" cy="140" rx="100" ry="100" strokeDasharray="40 40" transform="rotate(-15 200 140)"/>
        </g>
        {/* Calm center */}
        <circle cx="200" cy="140" r="50" fill="#5e6a7e"/>
        <circle cx="200" cy="140" r="50" fill="none" stroke="#2a2a35" strokeWidth="2"/>
        {/* Bird silhouettes inside */}
        <g fill="#1a1a24">
          <path d="M170 130 q5 -4 10 0 q5 -4 10 0" stroke="#1a1a24" strokeWidth="2" fill="none"/>
          <path d="M195 145 q4 -3 8 0 q4 -3 8 0" stroke="#1a1a24" strokeWidth="2" fill="none"/>
          <path d="M215 125 q4 -3 8 0 q4 -3 8 0" stroke="#1a1a24" strokeWidth="2" fill="none"/>
        </g>
        {/* Tiny karts entering eye from below */}
        <g>
          <rect x="180" y="200" width="14" height="6" rx="1" fill="#ff8c3a"/>
          <rect x="200" y="208" width="12" height="5" rx="1" fill="#1a1a24"/>
          <rect x="220" y="215" width="12" height="5" rx="1" fill="#5fb7d6"/>
        </g>
      </svg>
    );

    // 11. Riding through — flooded street
    case "ride": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#1a1d2c"/>
        {/* Sky lifted, lighter overhead */}
        <ellipse cx="200" cy="60" rx="200" ry="50" fill="#9aa0b4" opacity=".55"/>
        {/* Eye-ring darkening edges */}
        <ellipse cx="-50" cy="120" rx="180" ry="90" fill="#16182a" opacity=".85"/>
        <ellipse cx="450" cy="120" rx="180" ry="90" fill="#16182a" opacity=".85"/>
        {/* Street with floodwater */}
        <rect y="180" width="400" height="100" fill="#2d4a6a"/>
        <g stroke="#5fb7d6" strokeWidth="1" opacity=".4">
          <line x1="0" y1="200" x2="400" y2="200"/>
          <line x1="0" y1="220" x2="400" y2="220"/>
          <line x1="0" y1="240" x2="400" y2="240"/>
          <line x1="0" y1="260" x2="400" y2="260"/>
        </g>
        {/* Fallen tree */}
        <g>
          <path d="M-20 195 Q80 175 200 200" stroke="#2a1a10" strokeWidth="14" fill="none" strokeLinecap="round"/>
          <ellipse cx="170" cy="180" rx="32" ry="14" fill="#1a3520"/>
          <ellipse cx="60" cy="186" rx="20" ry="10" fill="#1a3520"/>
        </g>
        {/* Karts in line, splashing */}
        <g>
          <rect x="240" y="180" width="22" height="11" rx="2" fill="#ff8c3a"/>
          <circle cx="245" cy="193" r="3" fill="#0a0a0a"/><circle cx="259" cy="193" r="3" fill="#0a0a0a"/>
          <rect x="270" y="184" width="20" height="10" rx="2" fill="#5fb7d6"/>
          <rect x="298" y="186" width="18" height="9" rx="2" fill="#1a1a24"/>
          <rect x="320" y="188" width="16" height="8" rx="2" fill="#ffd966"/>
        </g>
        {/* Power line drooping */}
        <g stroke="#1a1a24" strokeWidth="2" fill="none">
          <path d="M30 70 Q100 130 30 200"/>
          <path d="M30 70 L20 60 L20 30 L40 30 L40 60 Z"/>
        </g>
        {/* Birds in distant eye */}
        <g fill="none" stroke="#fff" strokeWidth="1.5" opacity=".7">
          <path d="M170 70 q4 -3 8 0 q4 -3 8 0"/>
          <path d="M210 80 q3 -3 6 0 q3 -3 6 0"/>
        </g>
      </svg>
    );

    // 12. Caught — debris flying, lightning
    case "crash": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#0e0d18"/>
        {/* Sky */}
        <g fill="#2a1a24" opacity=".85">
          <ellipse cx="80" cy="40" rx="100" ry="28"/>
          <ellipse cx="280" cy="50" rx="130" ry="32"/>
        </g>
        {/* Lightning */}
        <path d="M280 30 L255 95 L275 95 L245 165 L280 105 L262 105 L290 38 Z" fill="#ffe28a" opacity=".95"/>
        {/* Wind streaks */}
        <g stroke="#aab2c8" strokeWidth="2" opacity=".55" fill="none">
          <path d="M0 100 Q120 80 240 110"/>
          <path d="M40 140 Q160 110 280 140"/>
          <path d="M80 180 Q200 150 320 180"/>
        </g>
        {/* Spinning metal piece */}
        <g transform="translate(220 150) rotate(35)">
          <rect x="-30" y="-4" width="60" height="8" fill="#a8b0c0"/>
          <rect x="-30" y="-4" width="60" height="2" fill="#fff" opacity=".7"/>
          <rect x="-30" y="2" width="60" height="2" fill="#0a0a0a"/>
        </g>
        {/* Karts (small, scattering) */}
        <g>
          <rect x="60" y="240" width="22" height="11" rx="2" fill="#ff8c3a"/>
          <circle cx="65" cy="253" r="3" fill="#0a0a0a"/><circle cx="79" cy="253" r="3" fill="#0a0a0a"/>
          {/* Captain figure */}
          <circle cx="71" cy="232" r="5" fill="#d8a06a"/>
          <rect x="68" y="237" width="6" height="6" fill="#5fb7d6"/>
          <rect x="100" y="244" width="20" height="9" rx="2" fill="#1a1a24"/>
          <rect x="135" y="246" width="18" height="9" rx="2" fill="#5fb7d6"/>
        </g>
        {/* Ground line w/ rain */}
        <rect y="265" width="400" height="15" fill="#1a1a24"/>
        <g stroke="#5fb7d6" strokeWidth="1" opacity=".5">
          <line x1="40" y1="180" x2="34" y2="220"/>
          <line x1="160" y1="200" x2="154" y2="240"/>
          <line x1="300" y1="190" x2="294" y2="230"/>
          <line x1="350" y1="200" x2="344" y2="240"/>
        </g>
      </svg>
    );

    // 13. Inside the walls — hospital lobby with crack
    case "hospital": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#1a1a24"/>
        {/* Hospital exterior */}
        <rect x="20" y="40" width="360" height="220" fill="#5e5a64"/>
        <rect x="20" y="40" width="360" height="6" fill="#3a3540"/>
        {/* Big glass panels */}
        <g>
          <rect x="40" y="70" width="100" height="180" fill="#2a3a52"/>
          <rect x="150" y="70" width="100" height="180" fill="#2a3a52"/>
          <rect x="260" y="70" width="100" height="180" fill="#2a3a52"/>
          <rect x="40" y="70" width="100" height="180" fill="none" stroke="#1a1a24" strokeWidth="3"/>
          <rect x="150" y="70" width="100" height="180" fill="none" stroke="#1a1a24" strokeWidth="3"/>
          <rect x="260" y="70" width="100" height="180" fill="none" stroke="#1a1a24" strokeWidth="3"/>
          {/* Spider crack on middle panel */}
          <g stroke="#fff" strokeWidth="1.2" fill="none" opacity=".9">
            <line x1="200" y1="160" x2="170" y2="100"/>
            <line x1="200" y1="160" x2="220" y2="90"/>
            <line x1="200" y1="160" x2="240" y2="120"/>
            <line x1="200" y1="160" x2="180" y2="220"/>
            <line x1="200" y1="160" x2="230" y2="240"/>
            <line x1="200" y1="160" x2="160" y2="180"/>
            <line x1="200" y1="160" x2="160" y2="220"/>
            <line x1="180" y1="130" x2="220" y2="150"/>
            <line x1="220" y1="130" x2="180" y2="180"/>
            <line x1="170" y1="100" x2="240" y2="120"/>
          </g>
          <circle cx="200" cy="160" r="3" fill="#fff"/>
        </g>
        {/* Sign over door */}
        <g>
          <rect x="160" y="50" width="80" height="14" fill="#9d2840" rx="1"/>
          <text x="200" y="60" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="bold" fill="#fff" letterSpacing="1">EMERGENCY</text>
        </g>
        {/* Glow inside (yellow generator light) */}
        <ellipse cx="90" cy="200" rx="40" ry="30" fill="#ffd966" opacity=".25"/>
        <ellipse cx="310" cy="200" rx="40" ry="30" fill="#ffd966" opacity=".25"/>
      </svg>
    );

    // 14. Hallway — empty hospital hallway
    case "hallway": return (
      <svg {...common}>
        <defs>
          <linearGradient id="hall-14" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3a48"/><stop offset=".5" stopColor="#5e5a64"/><stop offset="1" stopColor="#3a3a48"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#hall-14)"/>
        {/* Hallway perspective */}
        <g fill="#2a2a35">
          <polygon points="0,0 0,280 130,200 130,80"/>
          <polygon points="400,0 400,280 270,200 270,80"/>
        </g>
        {/* Floor */}
        <polygon points="0,280 130,200 270,200 400,280" fill="#1a1a24"/>
        <line x1="0" y1="280" x2="200" y2="200" stroke="#3a3540" strokeWidth="1"/>
        <line x1="400" y1="280" x2="200" y2="200" stroke="#3a3540" strokeWidth="1"/>
        {/* Ceiling */}
        <polygon points="0,0 130,80 270,80 400,0" fill="#16161e"/>
        {/* End wall */}
        <rect x="130" y="80" width="140" height="120" fill="#7a7882"/>
        {/* Doors on side */}
        <g fill="#3a2818">
          <rect x="20" y="120" width="20" height="80"/>
          <rect x="50" y="125" width="18" height="72"/>
          <rect x="335" y="125" width="18" height="72"/>
          <rect x="365" y="120" width="20" height="80"/>
        </g>
        {/* Lights on ceiling */}
        <g fill="#ffd966" opacity=".85">
          <rect x="180" y="40" width="40" height="6"/>
          <rect x="170" y="20" width="60" height="5"/>
        </g>
        <ellipse cx="200" cy="50" rx="80" ry="20" fill="#ffd966" opacity=".15"/>
        {/* Silhouette of small figure walking away */}
        <g fill="#1a1a24" opacity=".85">
          <ellipse cx="200" cy="200" rx="6" ry="3"/>
          <rect x="196" y="180" width="8" height="22" rx="2"/>
          <circle cx="200" cy="174" r="5"/>
        </g>
        {/* Stretcher in midground */}
        <g fill="#7a7882" stroke="#3a3540" strokeWidth="1">
          <rect x="160" y="220" width="80" height="14" rx="2"/>
          <circle cx="170" cy="240" r="5"/><circle cx="230" cy="240" r="5"/>
        </g>
      </svg>
    );

    // 15. The core — concrete cross-section
    case "core": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#1a1c24"/>
        {/* Outer building */}
        <rect x="20" y="40" width="360" height="220" fill="#2a2d38"/>
        {/* Inner concrete walls */}
        <rect x="80" y="80" width="240" height="160" fill="#5e5a64"/>
        <rect x="80" y="80" width="240" height="160" fill="none" stroke="#1a1a24" strokeWidth="6"/>
        {/* Inner core */}
        <rect x="120" y="110" width="160" height="100" fill="#ffd966" opacity=".15"/>
        <rect x="120" y="110" width="160" height="100" fill="none" stroke="#ffd966" strokeWidth="1" opacity=".5"/>
        {/* Concrete texture */}
        <g stroke="#3a3540" strokeWidth="1" opacity=".5">
          <line x1="80" y1="120" x2="320" y2="120"/>
          <line x1="80" y1="160" x2="320" y2="160"/>
          <line x1="80" y1="200" x2="320" y2="200"/>
          <line x1="140" y1="80" x2="140" y2="240"/>
          <line x1="200" y1="80" x2="200" y2="240"/>
          <line x1="260" y1="80" x2="260" y2="240"/>
        </g>
        {/* Steel beams cross */}
        <g stroke="#a8b0c0" strokeWidth="3" opacity=".6">
          <line x1="80" y1="80" x2="320" y2="240"/>
          <line x1="320" y1="80" x2="80" y2="240"/>
        </g>
        {/* Storm pressure outside (arrows) */}
        <g fill="#9d7fff" opacity=".7">
          <polygon points="20,40 60,55 60,45 20,50"/>
          <polygon points="380,40 340,55 340,45 380,50"/>
          <polygon points="20,260 60,245 60,255 20,260"/>
          <polygon points="380,260 340,245 340,255 380,260"/>
        </g>
        {/* People dots inside */}
        <g fill="#ffd966">
          <circle cx="160" cy="160" r="3"/><circle cx="200" cy="150" r="3"/><circle cx="240" cy="170" r="3"/>
          <circle cx="180" cy="190" r="3"/><circle cx="220" cy="180" r="3"/><circle cx="260" cy="195" r="3"/>
          <circle cx="150" cy="190" r="3"/><circle cx="270" cy="155" r="3"/>
        </g>
        <text x="200" y="65" textAnchor="middle" fontFamily="Georgia, serif" fontSize="11" fill="#aab2c8" letterSpacing="3">HARDENED CORE</text>
      </svg>
    );

    // 16. Ceiling — collapsing ceiling
    case "ceiling": return (
      <svg {...common}>
        <rect width="400" height="280" fill="#16161e"/>
        {/* Inside view */}
        <rect y="200" width="400" height="80" fill="#3a3540"/>
        {/* Walls */}
        <rect x="0" y="40" width="60" height="200" fill="#5e5a64"/>
        <rect x="340" y="40" width="60" height="200" fill="#5e5a64"/>
        {/* Ceiling tiles, broken */}
        <g fill="#7a7882">
          <rect x="60" y="40" width="60" height="50"/>
          <rect x="120" y="40" width="60" height="50"/>
          <rect x="240" y="40" width="60" height="50"/>
          <rect x="300" y="40" width="40" height="50"/>
        </g>
        {/* Hole — sky visible */}
        <polygon points="180,40 240,40 250,90 170,90" fill="#1a1d2c"/>
        <g stroke="#3a3540" strokeWidth="1">
          <line x1="60" y1="40" x2="340" y2="40"/>
          <line x1="60" y1="65" x2="340" y2="65"/>
          <line x1="60" y1="90" x2="340" y2="90"/>
        </g>
        {/* Falling tile */}
        <g fill="#7a7882" transform="rotate(15 220 130)">
          <rect x="200" y="120" width="40" height="8"/>
        </g>
        {/* Wind & rain pouring through */}
        <g stroke="#5fb7d6" strokeWidth="1.5" opacity=".7">
          <line x1="190" y1="50" x2="186" y2="100"/>
          <line x1="200" y1="50" x2="196" y2="100"/>
          <line x1="210" y1="50" x2="206" y2="100"/>
          <line x1="220" y1="50" x2="216" y2="100"/>
          <line x1="230" y1="50" x2="226" y2="100"/>
        </g>
        {/* People moving away, arrows */}
        <g fill="#ffd966" opacity=".8">
          <polygon points="290,180 320,180 320,170 340,185 320,200 320,190 290,190"/>
        </g>
        <text x="320" y="225" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" fill="#ffd966" opacity=".9" letterSpacing="2">EAST WING</text>
        {/* Dust */}
        <g fill="#8a8a92" opacity=".3">
          <circle cx="180" cy="140" r="6"/>
          <circle cx="240" cy="155" r="8"/>
          <circle cx="200" cy="170" r="5"/>
        </g>
      </svg>
    );

    // 17. Riding it out — kids huddled, single star
    case "ridingout": return (
      <svg {...common}>
        <defs>
          <linearGradient id="dawn-17" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a3548"/>
            <stop offset=".4" stopColor="#4a4055"/>
            <stop offset=".75" stopColor="#7a5a55"/>
            <stop offset="1" stopColor="#c08864"/>
          </linearGradient>
        </defs>
        <rect width="400" height="280" fill="url(#dawn-17)"/>
        {/* Single bright star */}
        <g>
          <circle cx="320" cy="60" r="3" fill="#fff8d8"/>
          <g stroke="#fff8d8" strokeWidth="1" opacity=".8">
            <line x1="320" y1="48" x2="320" y2="72"/>
            <line x1="308" y1="60" x2="332" y2="60"/>
          </g>
          <circle cx="320" cy="60" r="8" fill="#fff8d8" opacity=".15"/>
        </g>
        {/* Distant trees in silhouette */}
        <g fill="#1a1a24">
          <polygon points="0,200 30,180 60,200 90,170 130,200 170,180 200,200"/>
          <polygon points="200,200 240,175 280,200 320,180 360,200 400,180 400,200"/>
        </g>
        {/* Hospital silhouette */}
        <rect x="120" y="160" width="160" height="80" fill="#16161e"/>
        <g fill="#ffd966" opacity=".6">
          <rect x="135" y="175" width="10" height="14"/>
          <rect x="155" y="175" width="10" height="14"/>
          <rect x="175" y="175" width="10" height="14"/>
          <rect x="195" y="175" width="10" height="14"/>
          <rect x="215" y="175" width="10" height="14"/>
          <rect x="235" y="175" width="10" height="14"/>
          <rect x="255" y="175" width="10" height="14"/>
          <rect x="135" y="200" width="10" height="14"/>
          <rect x="175" y="200" width="10" height="14"/>
          <rect x="215" y="200" width="10" height="14"/>
          <rect x="255" y="200" width="10" height="14"/>
        </g>
        {/* Ground */}
        <rect y="240" width="400" height="40" fill="#1a1a24"/>
        {/* Six tiny figures huddled inside */}
        <g fill="#ffd966" opacity=".9">
          <circle cx="170" cy="225" r="3"/><circle cx="180" cy="225" r="3"/><circle cx="190" cy="225" r="3"/>
          <circle cx="200" cy="225" r="3"/><circle cx="210" cy="225" r="3"/><circle cx="220" cy="225" r="3"/>
        </g>
      </svg>
    );

    // 18. After the storm — dawn, cleanup, sun
    case "dawn": return (
      <svg {...common}>
        <defs>
          <linearGradient id="dawn-18" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8c8e0"/>
            <stop offset=".5" stopColor="#f0c898"/>
            <stop offset="1" stopColor="#fde9b6"/>
          </linearGradient>
          <radialGradient id="sun-18" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fff5c2"/><stop offset=".7" stopColor="#ffb244" stopOpacity=".7"/><stop offset="1" stopColor="#ffb244" stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="280" fill="url(#dawn-18)"/>
        {/* Sun rising behind broken homes */}
        <circle cx="200" cy="180" r="100" fill="url(#sun-18)"/>
        <circle cx="200" cy="180" r="36" fill="#fff8d8"/>
        {/* Distant houses, some broken */}
        <g fill="#3a2a30">
          <polygon points="20,200 60,170 100,200"/>
          <rect x="30" y="200" width="60" height="40"/>
          <polygon points="120,200 145,180 145,200"/>
          <rect x="120" y="200" width="60" height="40"/>
          {/* Broken roof */}
          <polygon points="200,200 230,178 270,200"/>
          <rect x="208" y="200" width="55" height="40"/>
          <polygon points="290,200 320,180 350,200"/>
          <rect x="295" y="200" width="60" height="40"/>
        </g>
        {/* Ground */}
        <rect y="240" width="400" height="40" fill="#3a3a48"/>
        <rect y="240" width="400" height="3" fill="#1a1a24"/>
        {/* Karts gathered, parents */}
        <g>
          <rect x="160" y="246" width="22" height="10" rx="2" fill="#ff8c3a"/>
          <circle cx="165" cy="258" r="3" fill="#0a0a0a"/><circle cx="179" cy="258" r="3" fill="#0a0a0a"/>
          <rect x="190" y="248" width="20" height="9" rx="2" fill="#1a1a24"/>
          <rect x="220" y="247" width="20" height="9" rx="2" fill="#5fb7d6"/>
        </g>
        {/* Family figures in silhouette */}
        <g fill="#1a1a24">
          <circle cx="115" cy="226" r="6"/><rect x="111" y="232" width="8" height="14"/>
          <circle cx="125" cy="232" r="4"/><rect x="121" y="236" width="8" height="10"/>
          <circle cx="285" cy="226" r="6"/><rect x="281" y="232" width="8" height="14"/>
          <circle cx="295" cy="232" r="4"/><rect x="291" y="236" width="8" height="10"/>
        </g>
        {/* Bird in clearing sky */}
        <g fill="none" stroke="#1a1a24" strokeWidth="1.5">
          <path d="M80 80 q5 -4 10 0 q5 -4 10 0"/>
          <path d="M310 100 q4 -3 8 0 q4 -3 8 0"/>
        </g>
      </svg>
    );

    default:
      return <svg {...common}><rect width="400" height="280" fill="#1a1a24"/></svg>;
  }
};

window.ChapterArt = ChapterArt;
