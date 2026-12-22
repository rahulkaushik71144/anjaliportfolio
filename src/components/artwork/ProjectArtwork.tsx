import type { ArtworkKey } from '../../types/portfolio';
import { StudyArtwork } from './StudyArtwork';

interface ProjectArtworkProps {
  artworkKey: ArtworkKey;
  title: string;
}

export function ProjectArtwork({ artworkKey, title }: ProjectArtworkProps) {
  switch (artworkKey) {
    case 'prime-video':
      return <PrimeVideoArt />;
    case 'imdb-india':
      return <ImdbIndiaArt />;
    case 'tiger-baby':
      return <TigerBabyArt />;
    case 'upstox':
      return <UpstoxArt />;
    case 'bombae':
      return <BombaeArt />;
    case 'high-creation':
      return <HighCreationArt />;
    case 'drinkfree':
      return <DrinkFreeArt />;
    case 'boojee-cafe':
      return <BoojeeCafeArt />;
    case 'lumos-cafe':
      return <LumosCafeArt />;
    default:
      return <StudyArtwork artworkKey={artworkKey} title={title} />;
  }
}

/* 01 — Amazon Prime Video India: Cinema obsidian-slate key-art & dual aspect crop guide */
function PrimeVideoArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 68% 34%, #1f6b8a 0%, #0e2e3d 42%, #070d12 88%)',
      }}
    >
      {/* Subtle architectural rim bands */}
      <svg viewBox="0 0 440 400" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="pv-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d9eef7" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#6fa9c2" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#0f2f3f" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <circle cx="220" cy="196" r="142" fill="none" stroke="url(#pv-ring)" strokeWidth="1.5" />
        <circle cx="220" cy="196" r="96" fill="#071119" fillOpacity="0.62" stroke="#90b8c9" strokeOpacity="0.28" strokeWidth="1" />
        {/* 16:9 horizontal thumbnail frame overlay */}
        <rect x="64" y="108" width="312" height="176" rx="4" fill="none" stroke="#f2f5f7" strokeOpacity="0.24" strokeDasharray="5 4" />
        {/* Play aperture triangle */}
        <polygon points="205,171 205,221 249,196" fill="none" stroke="#f2f5f7" strokeOpacity="0.88" strokeWidth="1.75" />
        {/* Sweeping smile-inspired geometric arc */}
        <path
          d="M 108 262 Q 220 318 332 262"
          fill="none"
          stroke="#64b8d9"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 322 257 L 335 261 L 328 273"
          fill="none"
          stroke="#64b8d9"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="220"
          y="92"
          textAnchor="middle"
          fill="#f2f5f7"
          fillOpacity="0.88"
          fontFamily="Archivo, sans-serif"
          fontWeight="800"
          fontSize="42"
          letterSpacing="-1.5"
        >
          PRIME
        </text>
        <text
          x="220"
          y="334"
          textAnchor="middle"
          fill="#90b8c9"
          fillOpacity="0.72"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          letterSpacing="3"
        >
          KEY ART · 16:9 / 9:16
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-overlay" />
    </div>
  );
}

/* 02 — IMDb India: Screening-room obsidian & iconic amber-gold editorial film index */
function ImdbIndiaArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(165deg, #161411 0%, #0d0c0a 60%, #1c160b 100%)',
      }}
    >
      <svg viewBox="0 0 360 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Vertical film sprocket frames along edges */}
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} fill="#f2efe6" fillOpacity="0.06">
            <rect x="20" y={28 + i * 38} width="10" height="22" rx="2" />
            <rect x="330" y={28 + i * 38} width="10" height="22" rx="2" />
          </g>
        ))}

        {/* Editorial amber index block */}
        <rect x="58" y="138" width="244" height="196" rx="10" fill="#d9a72b" />

        {/* Inside typography */}
        <text
          x="180"
          y="256"
          textAnchor="middle"
          fill="#0d0c0a"
          fontFamily="Archivo, sans-serif"
          fontWeight="900"
          fontSize="74"
          letterSpacing="-3"
        >
          IMDb
        </text>
        <line x1="78" y1="286" x2="282" y2="286" stroke="#0d0c0a" strokeOpacity="0.22" strokeWidth="1" />
        <text
          x="180"
          y="309"
          textAnchor="middle"
          fill="#0d0c0a"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="500"
          fontSize="10"
          letterSpacing="3.4"
        >
          INDIA · FILM INDEX
        </text>

        {/* Video timeline scrub rule below */}
        <line x1="58" y1="378" x2="302" y2="378" stroke="#f2efe6" strokeOpacity="0.18" strokeWidth="2" />
        <line x1="58" y1="378" x2="212" y2="378" stroke="#d9a72b" strokeWidth="2" />
        <circle cx="212" cy="378" r="5" fill="#d9a72b" />

        <text x="58" y="96" fill="#f2efe6" fillOpacity="0.46" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="2">
          REEL / CUT 02
        </text>
        <text x="302" y="96" textAnchor="end" fill="#d9a72b" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          00:58:14
        </text>
        <text x="58" y="400" fill="#8a816e" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.5">
          SHORT-FORM · LONG-FORM
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-60 mix-blend-overlay" />
    </div>
  );
}

/* 03 — Tiger Baby Records: Concentric cobalt vinyl grooves & kinetic typography */
function TigerBabyArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #101933 0%, #172752 48%, #0c111e 100%)',
      }}
    >
      <svg viewBox="0 0 440 350" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Vinyl disc concentric grooves offset right */}
        {Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={i}
            cx="296"
            cy="176"
            r={44 + i * 20}
            fill="none"
            stroke="#c7d0e0"
            strokeOpacity={0.07 + (i % 2 === 0 ? 0.06 : 0)}
            strokeWidth="1"
          />
        ))}
        {/* Vinyl label center */}
        <circle cx="296" cy="176" r="46" fill="#c64a37" />
        <circle cx="296" cy="176" r="8" fill="#0d111e" />

        {/* Monumental left-aligned label typography */}
        <text
          x="36"
          y="152"
          fill="#f4f5f7"
          fontFamily="Archivo, sans-serif"
          fontWeight="900"
          fontSize="58"
          letterSpacing="-2.5"
        >
          TIGER
        </text>
        <text
          x="36"
          y="206"
          fill="#f4f5f7"
          fillOpacity="0.88"
          fontFamily="Archivo, sans-serif"
          fontWeight="900"
          fontSize="58"
          letterSpacing="-2.5"
        >
          BABY
        </text>
        <line x1="36" y1="226" x2="196" y2="226" stroke="#c7d0e0" strokeOpacity="0.32" strokeWidth="1" />
        <text
          x="36"
          y="246"
          fill="#b9c0cc"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          letterSpacing="3"
        >
          RECORDS · VISUALS
        </text>
        {/* Minimal sound wave equalizer bars */}
        <g fill="#f4f5f7" fillOpacity="0.55">
          <rect x="36" y="64" width="3" height="16" />
          <rect x="44" y="54" width="3" height="36" />
          <rect x="52" y="60" width="3" height="24" />
          <rect x="60" y="48" width="3" height="48" />
          <rect x="68" y="62" width="3" height="20" />
          <rect x="76" y="56" width="3" height="32" />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-70 mix-blend-overlay" />
    </div>
  );
}

/* 04 — Upstox: Structured Swiss fintech slate-plum grid & carousel pagination */
function UpstoxArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(175deg, #271a38 0%, #15121d 55%, #0e0e12 100%)',
      }}
    >
      <svg viewBox="0 0 360 486" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Swiss vertical data lines */}
        {[60, 120, 180, 240, 300].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="486" stroke="#9d84c7" strokeOpacity="0.1" />
        ))}
        {/* Ascending minimal trend steps */}
        <rect x="60" y="302" width="52" height="114" fill="#9d84c7" fillOpacity="0.14" stroke="#9d84c7" strokeOpacity="0.3" />
        <rect x="124" y="256" width="52" height="160" fill="#9d84c7" fillOpacity="0.22" stroke="#9d84c7" strokeOpacity="0.4" />
        <rect x="188" y="198" width="52" height="218" fill="#9d84c7" fillOpacity="0.32" stroke="#c3b0e2" strokeOpacity="0.55" />
        <rect x="252" y="138" width="52" height="278" fill="#b49be0" fillOpacity="0.82" />

        {/* Trend polyline */}
        <polyline
          points="86,290 150,244 214,186 278,124"
          fill="none"
          stroke="#f1f0f4"
          strokeWidth="2"
        />
        <circle cx="278" cy="124" r="4.5" fill="#f1f0f4" />

        {/* Clean carousel slide indicator header */}
        <text x="60" y="64" fill="#f1f0f4" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="40" letterSpacing="-1.5">
          UP
        </text>
        <text x="60" y="88" fill="#a897c4" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="2.4">
          CAROUSEL · 01 / 05
        </text>

        {/* Carousel slide progression segments */}
        <g>
          <rect x="184" y="54" width="24" height="3" rx="1.5" fill="#f1f0f4" />
          <rect x="214" y="54" width="14" height="3" rx="1.5" fill="#f1f0f4" fillOpacity="0.25" />
          <rect x="234" y="54" width="14" height="3" rx="1.5" fill="#f1f0f4" fillOpacity="0.25" />
          <rect x="254" y="54" width="14" height="3" rx="1.5" fill="#f1f0f4" fillOpacity="0.25" />
          <rect x="274" y="54" width="14" height="3" rx="1.5" fill="#f1f0f4" fillOpacity="0.25" />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-50 mix-blend-overlay" />
    </div>
  );
}

/* 05 — Bombae by Bombay Shaving Company: Tactile mineral stone & minimal label packaging */
function BombaeArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #e0d7d0 0%, #cfc1ba 52%, #b99993 100%)',
      }}
    >
      <svg viewBox="0 0 440 340" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Soft geometric plinth shadow */}
        <ellipse cx="220" cy="276" rx="120" ry="18" fill="#232022" fillOpacity="0.12" />

        {/* Minimalist carton / label elevation */}
        <rect x="122" y="42" width="196" height="232" rx="14" fill="#f5f2ee" stroke="#232022" strokeOpacity="0.12" />
        {/* Inner muted blush panel */}
        <rect x="140" y="60" width="160" height="120" rx="8" fill="#c69893" fillOpacity="0.65" />

        {/* Hairline vertical capsule motif */}
        <rect x="205" y="78" width="30" height="84" rx="15" fill="none" stroke="#f5f2ee" strokeWidth="1.5" />
        <circle cx="220" cy="100" r="5" fill="#f5f2ee" />

        {/* Clean lowercase brand lockup */}
        <text
          x="220"
          y="218"
          textAnchor="middle"
          fill="#232022"
          fontFamily="Archivo, sans-serif"
          fontWeight="800"
          fontSize="31"
          letterSpacing="-1"
        >
          bombae
        </text>
        <line x1="158" y1="232" x2="282" y2="232" stroke="#232022" strokeOpacity="0.2" strokeWidth="1" />
        <text
          x="220"
          y="251"
          textAnchor="middle"
          fill="#5c4f4d"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="8.5"
          letterSpacing="2.2"
        >
          PACKAGING &amp; LABEL
        </text>

        {/* Subtle print crop marks */}
        <g stroke="#232022" strokeOpacity="0.32" strokeWidth="1">
          <line x1="110" y1="42" x2="118" y2="42" />
          <line x1="122" y1="30" x2="122" y2="38" />
          <line x1="322" y1="42" x2="330" y2="42" />
          <line x1="318" y1="30" x2="318" y2="38" />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-45 mix-blend-multiply" />
    </div>
  );
}

/* 06 — High Creation Interiors: Architectural travertine elevation & sunlit corridor */
function HighCreationArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #cdc1b2 0%, #a89988 55%, #2b2723 55.2%, #1a1816 100%)',
      }}
    >
      <svg viewBox="0 0 360 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Perspective architectural archway */}
        <rect x="74" y="64" width="212" height="316" fill="#1e1c19" />
        <path d="M 106 380 L 106 184 A 74 74 0 0 1 254 184 L 254 380 Z" fill="#eae4da" />

        {/* Sunlight geometric beam falling through arch */}
        <polygon points="106,184 218,128 218,380 106,380" fill="#8b735f" fillOpacity="0.22" />
        <line x1="180" y1="64" x2="180" y2="380" stroke="#1e1c19" strokeOpacity="0.12" />

        {/* Minimal interior plinth line */}
        <rect x="148" y="294" width="64" height="86" fill="#2b2622" />
        <circle cx="180" cy="272" r="14" fill="#c7baab" />

        {/* Architectural drafting annotations */}
        <text x="74" y="46" fill="#22211f" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="2">
          ELEV. 06 — FILM
        </text>
        <text
          x="180"
          y="428"
          textAnchor="middle"
          fill="#ece7df"
          fontFamily="Archivo, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="5"
        >
          HC
        </text>
        <line x1="94" y1="444" x2="266" y2="444" stroke="#ece7df" strokeOpacity="0.18" />
        <text x="180" y="464" textAnchor="middle" fill="#a89e92" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="2">
          INTERIOR WALKTHROUGH
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-overlay" />
    </div>
  );
}

/* 07 — DrinkFree: Botanical mineral sage & sculpted bottle label typography */
function DrinkFreeArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, #212e26 0%, #3d5044 52%, #19221c 100%)',
      }}
    >
      <svg viewBox="0 0 440 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Large soft botanical wave silhouette */}
        <path
          d="M 0 280 Q 120 220 220 270 T 440 245 L 440 420 L 0 420 Z"
          fill="#6f8275"
          fillOpacity="0.32"
        />

        {/* Centered wrap-around linen bottle label */}
        <rect x="86" y="76" width="268" height="252" rx="6" fill="#e6e3da" />
        <rect x="102" y="92" width="236" height="220" fill="none" stroke="#223027" strokeOpacity="0.24" strokeWidth="1" />

        {/* Minimal droplet/leaf geometric mark */}
        <path
          d="M 220 120 C 202 146 196 164 220 176 C 244 164 238 146 220 120 Z"
          fill="#556b5d"
        />

        <text
          x="220"
          y="224"
          textAnchor="middle"
          fill="#1b241e"
          fontFamily="Archivo, sans-serif"
          fontWeight="800"
          fontSize="36"
          letterSpacing="-1.4"
        >
          DrinkFree
        </text>
        <line x1="126" y1="242" x2="314" y2="242" stroke="#1b241e" strokeOpacity="0.2" />

        <text x="126" y="264" fill="#46574c" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6">
          VOL. 330 ML
        </text>
        <text x="314" y="264" textAnchor="end" fill="#46574c" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.6">
          NO. 07
        </text>
        <text x="220" y="294" textAnchor="middle" fill="#6f8275" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="2.4">
          BOTANICAL LABEL SPEC
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-multiply" />
    </div>
  );
}

/* 08 — Boojee Cafe: Roasted espresso ground & tactile specialty menu spread */
function BoojeeCafeArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #2b1e18 0%, #19120e 65%, #110c09 100%)',
      }}
    >
      <svg viewBox="0 0 360 510" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Espresso crema halo */}
        <circle cx="180" cy="112" r="96" fill="#a77b55" fillOpacity="0.16" />

        {/* Unbleached cream print menu card */}
        <rect x="46" y="68" width="268" height="364" rx="4" fill="#e8dfd3" />
        <rect x="62" y="84" width="236" height="332" fill="none" stroke="#231915" strokeOpacity="0.18" />

        {/* Menu masthead */}
        <text
          x="180"
          y="134"
          textAnchor="middle"
          fill="#231915"
          fontFamily="Archivo, sans-serif"
          fontWeight="900"
          fontSize="36"
          letterSpacing="-1.2"
        >
          BOOJEE
        </text>
        <text
          x="180"
          y="154"
          textAnchor="middle"
          fill="#7a5b40"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9"
          letterSpacing="3.4"
        >
          COFFEE &amp; BAR
        </text>
        <line x1="78" y1="170" x2="282" y2="170" stroke="#231915" strokeOpacity="0.25" />

        {/* Abstract menu rows */}
        {[
          ['ESPRESSO', '180'],
          ['CORTADO', '210'],
          ['FLAT WHITE', '240'],
          ['POUR OVER', '290'],
          ['COLD BREW', '260'],
          ['MATCHA', '310'],
        ].map(([item, price], idx) => (
          <g key={item}>
            <text
              x="78"
              y={204 + idx * 32}
              fill="#231915"
              fontFamily="DM Sans, sans-serif"
              fontWeight="600"
              fontSize="11"
              letterSpacing="0.8"
            >
              {item}
            </text>
            <line
              x1="164"
              y1={200 + idx * 32}
              x2="246"
              y2={200 + idx * 32}
              stroke="#231915"
              strokeOpacity="0.16"
              strokeDasharray="2 3"
            />
            <text
              x="282"
              y={204 + idx * 32}
              textAnchor="end"
              fill="#5d4634"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="10"
            >
              {price}
            </text>
          </g>
        ))}

        {/* Small crema cup mark at bottom */}
        <circle cx="180" cy="390" r="11" fill="none" stroke="#a77b55" strokeWidth="1.5" />
        <circle cx="180" cy="390" r="4" fill="#231915" />
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-multiply" />
    </div>
  );
}

/* 09 — Lumos Cafe: Sun-washed alabaster & morning brass solar arc */
function LumosCafeArt() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #f0ece2 0%, #e4dbc9 54%, #cfc0a2 100%)',
      }}
    >
      <svg viewBox="0 0 440 385" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Dramatic warm brass sunrise arc */}
        <circle cx="220" cy="212" r="128" fill="#c79f59" fillOpacity="0.88" />
        {/* Horizon shadow mask */}
        <rect x="0" y="212" width="440" height="173" fill="#24221b" />
        <line x1="48" y1="212" x2="392" y2="212" stroke="#f0ece2" strokeOpacity="0.35" strokeWidth="1" />

        {/* Reflected muted horizon rays */}
        <line x1="126" y1="242" x2="314" y2="242" stroke="#c79f59" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="158" y1="264" x2="282" y2="264" stroke="#c79f59" strokeOpacity="0.3" strokeWidth="1" />
        <line x1="184" y1="286" x2="256" y2="286" stroke="#c79f59" strokeOpacity="0.18" strokeWidth="1" />

        {/* Clean uppercase display wordmark */}
        <text
          x="220"
          y="186"
          textAnchor="middle"
          fill="#24221b"
          fontFamily="Archivo, sans-serif"
          fontWeight="800"
          fontSize="54"
          letterSpacing="6"
        >
          LUMOS
        </text>
        <text
          x="220"
          y="330"
          textAnchor="middle"
          fill="#efeae0"
          fillOpacity="0.8"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="9.5"
          letterSpacing="3.4"
        >
          CAFE · MENU EDITION
        </text>
        <text x="48" y="48" fill="#5e513e" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
          ALL-DAY DINING
        </text>
        <text x="392" y="48" textAnchor="end" fill="#5e513e" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="2">
          08:00 — 23:00
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-50 mix-blend-multiply" />
    </div>
  );
}
