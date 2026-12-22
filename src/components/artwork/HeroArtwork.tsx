export function HeroArtwork() {
  return (
    <div
      className="relative w-full h-[180px] sm:h-[220px] lg:h-[252px] rounded-[10px] overflow-hidden border border-[#252525] bg-[#161616] select-none"
      role="img"
      aria-label="Monochrome abstract architectural and typographic composition representing visual design and film editing"
    >
      {/* Tonal architectural base echoing the moody monochrome reference banner */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, #7f7f7d 0%, #a5a5a2 24%, #8d8d8a 43%, #171717 43.2%, #0a0a0a 68%, #6c6c6a 68.2%, #929290 100%)',
        }}
      />

      {/* Soft overhead studio vignette & depth shadows */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 110% at 54% 38%, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.58) 100%)',
        }}
      />

      {/* Crisp geometric cinema frame & Swiss grid overlay */}
      <svg
        viewBox="0 0 1440 252"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full opacity-90"
        aria-hidden="true"
      >
        {/* Subtle vertical editorial column hairlines */}
        <line x1="120" y1="0" x2="120" y2="252" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="480" y1="0" x2="480" y2="252" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="960" y1="0" x2="960" y2="252" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="1320" y1="0" x2="1320" y2="252" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />

        {/* Horizontal cinema aspect guideline */}
        <line x1="0" y1="126" x2="1440" y2="126" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1" />

        {/* Sculptural dark central monolith echoing film reel frame & chair silhouette poise */}
        <rect x="652" y="0" width="290" height="252" fill="#090909" />
        <path d="M 652 252 L 690 176 L 916 176 L 942 252 Z" fill="#1e1e1e" opacity="0.65" />
        <line x1="690" y1="176" x2="916" y2="176" stroke="#d4d4d2" strokeOpacity="0.24" strokeWidth="1.5" />
        <circle cx="718" cy="196" r="10" fill="#d8d8d6" fillOpacity="0.72" />

        {/* Minimalist diagonal aperture plane on left */}
        <polygon points="0,0 590,0 495,252 0,252" fill="#000000" fillOpacity="0.06" />
        <line x1="590" y1="0" x2="495" y2="252" stroke="#000000" strokeOpacity="0.18" strokeWidth="1" />

        {/* Right-side abstract film strip & typographic scale marks */}
        <rect x="1032" y="42" width="320" height="168" fill="none" stroke="#111111" strokeOpacity="0.32" strokeWidth="1" />
        <line x1="1032" y1="42" x2="1352" y2="210" stroke="#111111" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="1352" y1="42" x2="1032" y2="210" stroke="#111111" strokeOpacity="0.14" strokeWidth="1" />

        {/* Fine video timeline ticks along bottom edge */}
        {Array.from({ length: 48 }).map((_, i) => {
          const x = 48 + i * 28;
          const tall = i % 6 === 0;
          return (
            <line
              key={i}
              x1={x}
              y1={252}
              x2={x}
              y2={tall ? 236 : 244}
              stroke="#ffffff"
              strokeOpacity={tall ? 0.35 : 0.16}
              strokeWidth="1"
            />
          );
        })}

        {/* Registration crosshairs */}
        <g stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1">
          <line x1="34" y1="28" x2="46" y2="28" />
          <line x1="40" y1="22" x2="40" y2="34" />
          <line x1="1394" y1="28" x2="1406" y2="28" />
          <line x1="1400" y1="22" x2="1400" y2="34" />
        </g>

        {/* Subtle oversized typographic contour inside monolith */}
        <text
          x="797"
          y="148"
          textAnchor="middle"
          fill="#f5f5f5"
          fillOpacity="0.09"
          fontFamily="Archivo, sans-serif"
          fontWeight="800"
          fontSize="148"
          letterSpacing="-6"
        >
          24
        </text>
      </svg>

      {/* Quiet editorial caption anchors inside the cinema strip */}
      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase text-[#141414]/80">
          <span>Frame 01 — 24 FPS</span>
          <span className="hidden sm:inline text-[#141414]/75">Still &amp; Motion Index</span>
        </div>

        <div className="flex items-end justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
          <span className="text-[#141414]/80">Design · Packaging · Film</span>
          <span className="text-[#F5F5F5]/75 bg-[#080808]/65 px-2.5 py-1 rounded-full backdrop-blur-xs">
            09 Brands · 05 Disciplines
          </span>
        </div>
      </div>

      {/* Tactile film grain */}
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-75 mix-blend-overlay" />
    </div>
  );
}
