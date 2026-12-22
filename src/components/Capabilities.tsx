import { CAPABILITIES } from '../data/profile';
import type { WorkCategory } from '../types/portfolio';

interface CapabilitiesProps {
  onFilterByCapability: (category: WorkCategory) => void;
}

export function Capabilities({ onFilterByCapability }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 border-t border-[#252525]"
    >
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="capabilities-heading"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]"
          >
            INDEX / 04 / CAPABILITIES
          </h2>
          <p className="mt-3 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold tracking-[-0.025em] text-[#F5F5F5]">
            Design, packaging &amp; motion craft.
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262]">
          Click any discipline to view work
        </span>
      </div>

      <div className="border-t border-[#252525]">
        {CAPABILITIES.map((cap) => (
          <button
            key={cap.index}
            type="button"
            onClick={() => onFilterByCapability(cap.title)}
            className="group w-full border-b border-[#252525] py-7 sm:py-8 text-left transition-colors duration-200 hover:bg-[#101010] px-2 -mx-2 rounded-[6px] cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
              {/* Index & Title */}
              <div className="lg:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-[#626262] tabular-nums">
                  {cap.index} —
                </span>
                <span className="font-display text-[20px] sm:text-[23px] font-semibold tracking-[-0.02em] text-[#F5F5F5] transition-transform duration-200 group-hover:translate-x-1">
                  {cap.title}
                </span>
              </div>

              {/* Overview Prose */}
              <div className="lg:col-span-4">
                <p className="text-[14px] leading-[1.6] text-[#929292] group-hover:text-[#B8B8B8] transition-colors">
                  {cap.summary}
                </p>
              </div>

              {/* Exact Subcategories & Format Specs */}
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-2">
                <ul className="space-y-1 lg:text-right">
                  {cap.subcategories.map((sub) => (
                    <li
                      key={sub}
                      className="text-[13px] text-[#E0E0E0]"
                    >
                      {sub}
                    </li>
                  ))}
                </ul>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262] tabular-nums">
                  {cap.formats} ↗
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
