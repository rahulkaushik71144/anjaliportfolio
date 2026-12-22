export function AboutArtwork() {
  return (
    <div
      className="relative w-full aspect-[4/4.6] max-w-[420px] rounded-[10px] overflow-hidden border border-[#252525] bg-[#121212] select-none"
      role="img"
      aria-label="Minimalist monochrome geometric monogram composition representing Anjali"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 38%, #262624 0%, #141413 56%, #0b0b0b 100%)',
        }}
      />

      <svg
        viewBox="0 0 400 460"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {/* Architectural grid lines */}
        <line x1="60" y1="0" x2="60" y2="460" stroke="#f5f5f5" strokeOpacity="0.06" />
        <line x1="200" y1="0" x2="200" y2="460" stroke="#f5f5f5" strokeOpacity="0.06" />
        <line x1="340" y1="0" x2="340" y2="460" stroke="#f5f5f5" strokeOpacity="0.06" />
        <line x1="0" y1="140" x2="400" y2="140" stroke="#f5f5f5" strokeOpacity="0.06" />
        <line x1="0" y1="320" x2="400" y2="320" stroke="#f5f5f5" strokeOpacity="0.06" />

        {/* Concentric optical aperture circles */}
        <circle cx="200" cy="220" r="142" fill="none" stroke="#f5f5f5" strokeOpacity="0.12" />
        <circle cx="200" cy="220" r="102" fill="#181816" fillOpacity="0.9" stroke="#f5f5f5" strokeOpacity="0.18" />

        {/* Sculptural geometric 'A' monogram */}
        <path
          d="M 200 108 L 284 316 L 244 316 L 226 268 L 174 268 L 156 316 L 116 316 Z M 185 236 L 215 236 L 200 190 Z"
          fill="#F5F5F5"
          fillRule="evenodd"
        />

        {/* Minimal horizontal cut rule evoking video timeline & Swiss baseline */}
        <line x1="48" y1="220" x2="352" y2="220" stroke="#080808" strokeOpacity="0.7" strokeWidth="2.5" />
        <circle cx="200" cy="220" r="4" fill="#080808" stroke="#F5F5F5" strokeWidth="1.5" />

        {/* Corner registration marks */}
        <path d="M 24 44 L 24 24 L 44 24" fill="none" stroke="#f5f5f5" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M 356 24 L 376 24 L 376 44" fill="none" stroke="#f5f5f5" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M 24 416 L 24 436 L 44 436" fill="none" stroke="#f5f5f5" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M 356 436 L 376 436 L 376 416" fill="none" stroke="#f5f5f5" strokeOpacity="0.35" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between p-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
        <div className="flex items-center justify-between">
          <span>Monogram / 01</span>
          <span>IN — IST</span>
        </div>
        <div className="flex items-center justify-between text-[#F5F5F5]/80">
          <span>Anjali</span>
          <span>Still + Motion</span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-70 mix-blend-overlay" />
    </div>
  );
}
