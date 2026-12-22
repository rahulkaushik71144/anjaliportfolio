import type { PortfolioItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ExperimentsProps {
  studies: PortfolioItem[];
  onSelectStudy: (item: PortfolioItem) => void;
}

export function Experiments({ studies, onSelectStudy }: ExperimentsProps) {
  return (
    <section
      id="studies"
      aria-labelledby="studies-heading"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 border-t border-[#252525]"
    >
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="studies-heading"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]"
          >
            INDEX / 02 / FORMAT &amp; TYPE STUDIES
          </h2>
          <p className="mt-2.5 text-[14px] text-[#929292] max-w-[540px]">
            Modular grid notes, thumbnail crop architectures, cut-rhythm scores, packaging dielines, and menu systems behind the commissioned work.
          </p>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262] tabular-nums shrink-0">
          {String(studies.length).padStart(2, '0')} Studies
        </span>
      </div>

      {/* Uniform 3-column editorial shelf */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {studies.map((study) => (
          <ProjectCard
            key={study.id}
            item={study}
            onSelect={onSelectStudy}
            variant="uniform"
          />
        ))}
      </div>
    </section>
  );
}
