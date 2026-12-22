import type { PortfolioItem, WorkCategory } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  items: PortfolioItem[];
  activeCategory: WorkCategory | 'All';
  onSelectProject: (item: PortfolioItem) => void;
  onResetFilter: () => void;
}

export function ProjectGrid({
  items,
  activeCategory,
  onSelectProject,
  onResetFilter,
}: ProjectGridProps) {
  // Desktop 3-column asymmetrical masonry stacks (prevents awkward empty vertical gaps)
  const desktopColumns: [PortfolioItem[], PortfolioItem[], PortfolioItem[]] = [
    [],
    [],
    [],
  ];
  items.forEach((item, idx) => {
    const colIndex = activeCategory === 'All' ? item.columnDesktop : (idx % 3);
    desktopColumns[colIndex].push(item);
  });

  // Tablet 2-column staggered stacks
  const tabletColumns: [PortfolioItem[], PortfolioItem[]] = [[], []];
  items.forEach((item, idx) => {
    tabletColumns[idx % 2].push(item);
  });

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28"
    >
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2
          id="selected-work-heading"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]"
        >
          INDEX / 01 / SELECTED WORK
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262] tabular-nums">
          {activeCategory === 'All'
            ? `${String(items.length).padStart(2, '0')} Collaborations`
            : `${activeCategory} · ${String(items.length).padStart(2, '0')}`}
        </span>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[10px] border border-[#252525] bg-[#101010] px-6 py-16 text-center">
          <p className="text-[14px] text-[#929292]">
            No projects match this filter right now.
          </p>
          <button
            type="button"
            onClick={onResetFilter}
            className="mt-4 rounded-full border border-[#3a3a3a] px-4 py-2 text-[11px] font-medium text-[#F5F5F5] transition-colors hover:bg-[#1C1C1C] cursor-pointer"
          >
            Show all collaborations
          </button>
        </div>
      ) : (
        <>
          {/* Mobile: 1-column natural flow with varied aspect ratios */}
          <div className="flex flex-col gap-4 sm:hidden">
            {items.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
                onSelect={onSelectProject}
                variant="masonry"
              />
            ))}
          </div>

          {/* Tablet: 2-column asymmetrical masonry */}
          <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 items-start">
            {tabletColumns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                {col.map((item) => (
                  <ProjectCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectProject}
                    variant="masonry"
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Desktop: 3-column asymmetrical masonry */}
          <div className="hidden lg:grid grid-cols-3 gap-4 items-start">
            {desktopColumns.map((col, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-4">
                {col.map((item) => (
                  <ProjectCard
                    key={item.id}
                    item={item}
                    onSelect={onSelectProject}
                    variant="masonry"
                  />
                ))}
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
