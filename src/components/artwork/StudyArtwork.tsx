import type { ArtworkKey } from '../../types/portfolio';

interface StudyArtworkProps {
  artworkKey: ArtworkKey;
  title: string;
}

export function StudyArtwork({ artworkKey, title }: StudyArtworkProps) {
  switch (artworkKey) {
    case 'study-carousel':
      return <CarouselStudy />;
    case 'study-vertical-thumb':
      return <VerticalThumbStudy />;
    case 'study-horizontal-thumb':
      return <HorizontalThumbStudy />;
    case 'study-video-rhythm':
      return <VideoRhythmStudy />;
    case 'study-packaging-dieline':
      return <PackagingDielineStudy />;
    case 'study-menu-grid':
      return <MenuGridStudy />;
    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#1a1a1a] text-[#929292] font-mono text-xs">
          {title}
        </div>
      );
  }
}

/* 01 — Multi-slide Carousel Grid System (Monochrome print-sheet aesthetic) */
function CarouselStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #c9c9c5 0%, #a5a5a0 65%, #8a8a84 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Three connected 4:5 slide frames */}
        <rect x="34" y="88" width="102" height="148" fill="#181817" />
        <rect x="149" y="88" width="102" height="148" fill="#eaeae6" stroke="#181817" strokeOpacity="0.2" />
        <rect x="264" y="88" width="102" height="148" fill="#2c2c2a" />
        {/* Continuous editorial horizon line across slides */}
        <line x1="20" y1="168" x2="380" y2="168" stroke="#f5f5f2" strokeWidth="2.5" strokeOpacity="0.82" />
        <circle cx="149" cy="168" r="14" fill="#c9c9c5" stroke="#181817" strokeWidth="1.5" />
        <text x="50" y="122" fill="#f5f5f2" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="22">
          01
        </text>
        <text x="165" y="122" fill="#181817" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="22">
          02
        </text>
        <text x="280" y="122" fill="#f5f5f2" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="22">
          03
        </text>
        <text x="34" y="290" fill="#181817" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          Carousel Grid System
        </text>
        <text x="34" y="310" fill="#32322f" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          SINGLE &amp; MULTI-SLIDE · 4:5
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-60 mix-blend-multiply" />
    </div>
  );
}

/* 02 — Vertical Cover Frame (Cool ice-blue print wash echoing reference card 02) */
function VerticalThumbStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #dde7ee 0%, #bfd2de 58%, #9cb7ca 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Concentric 9:16 -> 4:5 -> 1:1 safe frames */}
        <rect x="130" y="34" width="140" height="248" rx="6" fill="none" stroke="#1b3140" strokeOpacity="0.45" strokeWidth="1.25" />
        <rect x="130" y="70" width="140" height="175" fill="#1b3140" fillOpacity="0.08" stroke="#1b3140" strokeOpacity="0.7" strokeDasharray="4 3" />
        <rect x="130" y="88" width="140" height="140" fill="none" stroke="#2c6082" strokeWidth="1.5" />
        <text x="200" y="164" textAnchor="middle" fill="#1b3140" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="24" letterSpacing="-0.8">
          9:16
        </text>
        <text x="200" y="184" textAnchor="middle" fill="#2c6082" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" letterSpacing="1.8">
          SAFE CROP
        </text>
        <text x="34" y="318" fill="#1b3140" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          Vertical Cover Frame
        </text>
        <text x="34" y="338" fill="#32556b" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          INSTAGRAM THUMBNAILS
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-45 mix-blend-multiply" />
    </div>
  );
}

/* 03 — YouTube Horizontal Frame Index (Warm dusty mauve-ash echoing reference card 03) */
function HorizontalThumbStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #c6bcb5 0%, #a1948e 56%, #746762 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* 16:9 YouTube canvas */}
        <rect x="42" y="76" width="316" height="178" rx="6" fill="#1b1918" />
        {/* Rule-of-thirds overlay */}
        <line x1="147" y1="76" x2="147" y2="254" stroke="#f0ece8" strokeOpacity="0.18" />
        <line x1="252" y1="76" x2="252" y2="254" stroke="#f0ece8" strokeOpacity="0.18" />
        <line x1="42" y1="135" x2="358" y2="135" stroke="#f0ece8" strokeOpacity="0.18" />
        <line x1="42" y1="194" x2="358" y2="194" stroke="#f0ece8" strokeOpacity="0.18" />
        {/* Focal anchor circle */}
        <circle cx="252" cy="135" r="24" fill="#c79e88" fillOpacity="0.88" />
        {/* Timestamp safe pill bottom-right */}
        <rect x="296" y="224" width="48" height="18" rx="3" fill="#080808" stroke="#f0ece8" strokeOpacity="0.4" />
        <text x="320" y="236" textAnchor="middle" fill="#f0ece8" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          12:04
        </text>
        <text x="64" y="182" fill="#f5f1ed" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="26" letterSpacing="-1">
          16:9
        </text>
        <text x="42" y="298" fill="#1a1816" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          YouTube Frame Index
        </text>
        <text x="42" y="318" fill="#2c2725" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          HORIZONTAL THUMBNAILS
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-multiply" />
    </div>
  );
}

/* 04 — Cut & Timecode Rhythm */
function VideoRhythmStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #1b1c1e 0%, #101112 72%, #0a0a0b 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Track strips */}
        <rect x="34" y="88" width="90" height="26" rx="3" fill="#f5f5f5" fillOpacity="0.9" />
        <rect x="130" y="88" width="42" height="26" rx="3" fill="#929292" fillOpacity="0.6" />
        <rect x="178" y="88" width="118" height="26" rx="3" fill="#f5f5f5" fillOpacity="0.45" />
        <rect x="302" y="88" width="64" height="26" rx="3" fill="#f5f5f5" fillOpacity="0.22" />

        <rect x="34" y="128" width="150" height="20" rx="3" fill="#3a3b3f" />
        <rect x="192" y="128" width="174" height="20" rx="3" fill="#52545a" />

        <rect x="34" y="162" width="332" height="12" rx="2" fill="#232427" />
        {/* Audio waveform peaks */}
        {Array.from({ length: 42 }).map((_, i) => {
          const h = 8 + Math.abs(Math.sin(i * 0.72) * 28) + (i % 5 === 0 ? 10 : 0);
          return (
            <rect
              key={i}
              x={36 + i * 7.8}
              y={216 - h / 2}
              width="3"
              height={h}
              rx="1.5"
              fill={i < 22 ? '#f5f5f5' : '#58585d'}
            />
          );
        })}

        {/* Vertical playhead */}
        <line x1="204" y1="68" x2="204" y2="250" stroke="#f5f5f5" strokeWidth="1.5" />
        <polygon points="198,66 210,66 204,76" fill="#f5f5f5" />

        <text x="34" y="302" fill="#f5f5f5" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          Cut &amp; Timecode Rhythm
        </text>
        <text x="34" y="322" fill="#929292" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          REELS · SHORTS · YOUTUBE
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-overlay" />
    </div>
  );
}

/* 05 — Label & Dieline Grid */
function PackagingDielineStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #d7d0c4 0%, #beb5a6 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Wireframe box dieline */}
        <rect x="64" y="96" width="84" height="140" fill="none" stroke="#1b1a18" strokeOpacity="0.6" strokeWidth="1.2" />
        <rect x="148" y="96" width="104" height="140" fill="#1b1a18" fillOpacity="0.06" stroke="#1b1a18" strokeWidth="1.2" />
        <rect x="252" y="96" width="84" height="140" fill="none" stroke="#1b1a18" strokeOpacity="0.6" strokeWidth="1.2" />
        {/* Fold flaps */}
        <rect x="148" y="54" width="104" height="42" fill="none" stroke="#6f7d72" strokeDasharray="4 3" strokeWidth="1.2" />
        <rect x="148" y="236" width="104" height="28" fill="none" stroke="#6f7d72" strokeDasharray="4 3" strokeWidth="1.2" />
        <text x="200" y="172" textAnchor="middle" fill="#1b1a18" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="14" letterSpacing="3">
          FRONT
        </text>
        <text x="106" y="170" textAnchor="middle" fill="#4f4c46" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          SIDE
        </text>
        <text x="294" y="170" textAnchor="middle" fill="#4f4c46" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          SPEC
        </text>
        <text x="34" y="302" fill="#1b1a18" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          Label &amp; Dieline Grid
        </text>
        <text x="34" y="322" fill="#49453e" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          PRODUCT PACKAGING &amp; PRINT
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-55 mix-blend-multiply" />
    </div>
  );
}

/* 06 — Menu Type Ledger */
function MenuGridStudy() {
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #eae2d6 0%, #d4c5b2 100%)' }}
    >
      <svg viewBox="0 0 400 375" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
        {/* Two-column editorial menu sheet */}
        <rect x="44" y="54" width="312" height="202" rx="3" fill="#f6f2ec" stroke="#211a16" strokeOpacity="0.16" />
        <line x1="200" y1="74" x2="200" y2="236" stroke="#211a16" strokeOpacity="0.14" />
        {/* Left column rules */}
        <rect x="64" y="84" width="66" height="8" fill="#211a16" />
        {[110, 134, 158, 182, 206].map((y) => (
          <g key={y}>
            <line x1="64" y1={y} x2="146" y2={y} stroke="#211a16" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="164" y={y - 3} width="18" height="6" fill="#866d58" fillOpacity="0.7" />
          </g>
        ))}
        {/* Right column rules */}
        <rect x="220" y="84" width="76" height="8" fill="#866d58" />
        {[110, 134, 158, 182, 206].map((y) => (
          <g key={y}>
            <line x1="220" y1={y} x2="302" y2={y} stroke="#211a16" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="318" y={y - 3} width="18" height="6" fill="#211a16" fillOpacity="0.5" />
          </g>
        ))}
        <text x="44" y="302" fill="#211a16" fontFamily="Archivo, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.5">
          Menu Type Ledger
        </text>
        <text x="44" y="322" fill="#59493b" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
          CAFE · RESTAURANT · F&amp;B
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 grain-overlay opacity-50 mix-blend-multiply" />
    </div>
  );
}
