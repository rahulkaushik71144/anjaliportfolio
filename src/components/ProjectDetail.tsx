import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { PortfolioItem } from '../types/portfolio';
import { ProjectArtwork } from './artwork/ProjectArtwork';

interface ProjectDetailProps {
  item: PortfolioItem;
  collectionItems: PortfolioItem[];
  onClose: () => void;
  onNavigate: (item: PortfolioItem) => void;
}

export function ProjectDetail({
  item,
  collectionItems,
  onClose,
  onNavigate,
}: ProjectDetailProps) {
  const currentIndex = collectionItems.findIndex((i) => i.id === item.id);
  const prevItem =
    collectionItems[(currentIndex - 1 + collectionItems.length) % collectionItems.length];
  const nextItem =
    collectionItems[(currentIndex + 1) % collectionItems.length];

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevItem && collectionItems.length > 1) {
        onNavigate(prevItem);
      }
      if (e.key === 'ArrowRight' && nextItem && collectionItems.length > 1) {
        onNavigate(nextItem);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate, prevItem, nextItem, collectionItems.length]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/92 backdrop-blur-md p-3 sm:p-6 lg:p-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="monograph-enter relative flex max-h-[92vh] w-full max-w-[1220px] flex-col overflow-hidden rounded-[12px] border border-[#252525] bg-[#101010] shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[#252525] px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#929292]">
            <span className="tabular-nums text-[#F5F5F5]">
              {item.collection === 'work' ? 'WORK' : 'STUDY'} / {item.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">{item.sector}</span>
          </div>

          <div className="flex items-center gap-2">
            {collectionItems.length > 1 && (
              <div className="hidden sm:flex items-center gap-1 mr-2">
                <button
                  type="button"
                  onClick={() => onNavigate(prevItem)}
                  aria-label={`Previous: ${prevItem.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#252525] text-[#929292] transition-colors hover:border-[#4a4a4a] hover:bg-[#1C1C1C] hover:text-[#F5F5F5] cursor-pointer"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(nextItem)}
                  aria-label={`Next: ${nextItem.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#252525] text-[#929292] transition-colors hover:border-[#4a4a4a] hover:bg-[#1C1C1C] hover:text-[#F5F5F5] cursor-pointer"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project detail"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#252525] bg-[#141414] px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F5F5] transition-colors hover:border-[#4a4a4a] hover:bg-[#1C1C1C] cursor-pointer"
            >
              <span className="hidden sm:inline">Close</span>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Artwork Stage */}
            <div className="lg:col-span-6 border-b lg:border-b-0 lg:border-r border-[#252525] bg-[#0a0a0a] p-5 sm:p-8 flex items-center justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/4.3] overflow-hidden rounded-[10px] border border-[#252525]">
                <ProjectArtwork artworkKey={item.artworkKey} title={item.title} />
              </div>
            </div>

            {/* Editorial Monograph Copy */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center rounded-full border border-[#2c2c2c] bg-[#141414] px-3 py-1 text-[10px] font-medium text-[#F5F5F5]">
                    {item.primaryCategory}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262] tabular-nums">
                    {item.year}
                  </span>
                </div>

                <h2
                  id="monograph-title"
                  className="font-display text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F5]"
                >
                  {item.title}
                </h2>

                <p className="mt-4 text-[15px] leading-[1.6] text-[#B8B8B8]">
                  {item.shortDescription}
                </p>

                {/* Metadata Specs Table */}
                <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-b border-[#252525] py-5">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      Role
                    </p>
                    <p className="mt-1 text-[13px] text-[#F5F5F5]">{item.role}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      Sector
                    </p>
                    <p className="mt-1 text-[13px] text-[#F5F5F5]">{item.sector}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      Formats &amp; Specs
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#C4C4C4]">
                      {item.formatSpec}
                    </p>
                  </div>
                </div>

                {/* Case Study Narrative */}
                <div className="mt-7 space-y-5">
                  <div>
                    <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      01 — Brief
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.62] text-[#B0B0B0]">
                      {item.brief}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      02 — Direction
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.62] text-[#B0B0B0]">
                      {item.approach}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262]">
                      03 — Outcome
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.62] text-[#B0B0B0]">
                      {item.outcome}
                    </p>
                  </div>
                </div>

                {/* Deliverables */}
                <div className="mt-7">
                  <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262] mb-2.5">
                    Deliverables
                  </h3>
                  <ul className="space-y-1.5 border-t border-[#252525] pt-3">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center justify-between text-[13px] text-[#D8D8D8]"
                      >
                        <span>{del}</span>
                        <span className="font-mono text-[9px] text-[#626262]">✓</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Palette Swatches */}
                <div className="mt-7">
                  <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262] mb-2.5">
                    Palette Study
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {item.palette.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="rounded-[8px] border border-[#252525] bg-[#141414] p-2"
                      >
                        <div
                          className="h-8 w-full rounded-[5px] border border-white/10"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <p className="mt-2 truncate text-[11px] font-medium text-[#F5F5F5]">
                          {swatch.name}
                        </p>
                        <p className="font-mono text-[9px] uppercase text-[#626262]">
                          {swatch.hex}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Prev / Next Switch */}
              {collectionItems.length > 1 && (
                <div className="flex items-center justify-between border-t border-[#252525] pt-5 gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(prevItem)}
                    className="group flex flex-col items-start text-left cursor-pointer"
                  >
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262] group-hover:text-[#929292]">
                      ← Previous
                    </span>
                    <span className="mt-0.5 text-[13px] font-medium text-[#F5F5F5] group-hover:underline underline-offset-4">
                      {prevItem.title}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate(nextItem)}
                    className="group flex flex-col items-end text-right cursor-pointer"
                  >
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#626262] group-hover:text-[#929292]">
                      Next →
                    </span>
                    <span className="mt-0.5 text-[13px] font-medium text-[#F5F5F5] group-hover:underline underline-offset-4">
                      {nextItem.title}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
