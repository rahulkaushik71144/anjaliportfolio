import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '../types/portfolio';
import { ProjectArtwork } from './artwork/ProjectArtwork';

interface ProjectCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
  variant?: 'masonry' | 'uniform';
}

export function ProjectCard({
  item,
  onSelect,
  variant = 'masonry',
}: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Open case study for ${item.title}, ${item.primaryCategory}`}
      className={`group relative block w-full overflow-hidden rounded-[10px] border border-[#252525] bg-[#141414] text-left transition-colors duration-300 ease-out hover:border-[#4a4a4a] focus-visible:border-[#F5F5F5] cursor-pointer ${
        variant === 'masonry' ? item.aspectClass : 'aspect-[4/3.75]'
      }`}
    >
      {/* Artwork Layer with smooth compositor-only zoom & brightness transition */}
      <div className="absolute inset-0 transition-[transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] group-hover:brightness-[0.94] group-focus-visible:scale-[1.03]">
        <ProjectArtwork artworkKey={item.artworkKey} title={item.title} />
      </div>

      {/* Measured contrast scrim at bottom & subtle top scrim for badge legibility */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent ${
          variant === 'uniform' ? 'opacity-70' : ''
        }`}
      />
      {variant === 'masonry' ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/82 via-black/38 to-transparent transition-opacity duration-300 group-hover:from-black/90"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
      )}

      {/* Top Row: Numbered Indicator + Subtle Inspect Arrow on Hover */}
      <div className="relative z-10 flex items-center justify-between p-3.5 sm:p-4">
        <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-full border border-white/15 bg-[#080808]/68 px-2 font-mono text-[10px] font-medium text-[#F5F5F5] backdrop-blur-sm tabular-nums">
          {item.index}
        </span>

        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-[#080808]/68 text-[#F5F5F5] opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 backdrop-blur-sm"
        >
          <ArrowUpRight size={13} strokeWidth={1.75} />
        </span>
      </div>

      {/* Bottom Area: Always visible for Selected Work masonry; reveal on hover for Format Studies */}
      {variant === 'masonry' ? (
        <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4">
          <p className="mb-2.5 max-w-[92%] text-[12px] leading-[1.45] text-[#F5F5F5]/90 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 line-clamp-2">
            {item.shortDescription}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0d0d0d]/82 px-3 py-1 text-[11px] font-medium text-[#F5F5F5] backdrop-blur-sm whitespace-nowrap">
              {item.title}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/12 bg-[#1a1a1a]/76 px-2.5 py-1 text-[10px] text-[#C8C8C8] backdrop-blur-sm whitespace-nowrap">
              {item.subtitle}
            </span>
          </div>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-4 flex items-center justify-between gap-2 opacity-0 translate-y-1.5 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-[#0d0d0d]/85 px-2.5 py-1 text-[10px] font-medium text-[#F5F5F5] backdrop-blur-sm whitespace-nowrap">
            {item.subtitle}
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#F5F5F5]/90 whitespace-nowrap">
            Inspect Study →
          </span>
        </div>
      )}
    </button>
  );
}
