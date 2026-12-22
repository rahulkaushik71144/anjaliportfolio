import { PROFILE, WORK_CATEGORIES } from '../data/profile';
import type { WorkCategory } from '../types/portfolio';
import { HeroArtwork } from './artwork/HeroArtwork';

interface HeroProps {
  activeCategory: WorkCategory | 'All';
  onSelectCategory: (category: WorkCategory | 'All') => void;
  totalMatchingCount: number;
}

export function Hero({
  activeCategory,
  onSelectCategory,
  totalMatchingCount,
}: HeroProps) {
  const marqueeItems = Array.from({ length: 4 });

  return (
    <section
      id="index"
      aria-label="Introduction"
      className="relative w-full pt-0 pb-10 sm:pb-12"
    >
      {/* Oversized Masthead Typography with seamless marquee & zero horizontal overflow */}
      <div className="relative w-full overflow-hidden pt-2 sm:pt-3 pb-3 sm:pb-4 select-none">
        <h1 className="sr-only">
          {PROFILE.name} — {PROFILE.role}
        </h1>
        <div
          aria-hidden="true"
          className="masthead-marquee items-baseline"
        >
          {marqueeItems.map((_, idx) => (
            <div
              key={idx}
              className="flex items-baseline whitespace-nowrap pr-10 sm:pr-14"
            >
              <span className="font-display font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[#F5F5F5] text-[clamp(3.6rem,12.2vw,10.75rem)]">
                ANJALI
              </span>
              <span className="mx-5 sm:mx-8 font-display font-semibold uppercase leading-[0.86] tracking-[-0.03em] text-[#4a4a4a] text-[clamp(2.4rem,8vw,6.8rem)]">
                —
              </span>
              <span className="font-display font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[#F5F5F5] text-[clamp(3.6rem,12.2vw,10.75rem)]">
                GRAPHIC DESIGNER &amp; VIDEO EDITOR
              </span>
              <span className="mx-5 sm:mx-8 font-display font-semibold uppercase leading-[0.86] text-[#4a4a4a] text-[clamp(2.4rem,8vw,6.8rem)]">
                —
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Gutter */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Wide Cropped Cinematic Hero Artwork */}
        <HeroArtwork />

        {/* Large Bold Multiline Introduction Statement */}
        <div className="mt-8 sm:mt-11 lg:mt-14 max-w-[920px]">
          <p className="font-display text-[clamp(1.75rem,3.1vw,2.65rem)] font-bold leading-[1.09] tracking-[-0.03em] text-[#F5F5F5] [text-wrap:balance]">
            {PROFILE.heroStatement}
          </p>
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter selected work by creative discipline"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap"
          >
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              aria-pressed={activeCategory === 'All'}
              className={`whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer ${
                activeCategory === 'All'
                  ? 'border-[#F5F5F5] bg-[#F5F5F5] text-[#080808]'
                  : 'border-[#252525] bg-[#101010] text-[#929292] hover:border-[#444444] hover:bg-[#1C1C1C] hover:text-[#F5F5F5]'
              }`}
            >
              All Work
            </button>
            {WORK_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    onSelectCategory(isSelected ? 'All' : category)
                  }
                  aria-pressed={isSelected}
                  className={`whitespace-nowrap shrink-0 rounded-full border px-4 py-1.5 text-[11px] font-medium tracking-[0.01em] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#F5F5F5] bg-[#F5F5F5] text-[#080808]'
                      : 'border-[#252525] bg-[#101010] text-[#929292] hover:border-[#444444] hover:bg-[#1C1C1C] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {activeCategory !== 'All' && (
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#929292] tabular-nums whitespace-nowrap shrink-0">
              Showing {String(totalMatchingCount).padStart(2, '0')} matching ·{' '}
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="underline underline-offset-4 text-[#F5F5F5] hover:opacity-80 cursor-pointer"
              >
                Reset
              </button>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
