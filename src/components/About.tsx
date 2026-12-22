import { BRAND_ROSTER, PROFILE } from '../data/profile';
import { AboutArtwork } from './artwork/AboutArtwork';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 border-t border-[#252525]"
    >
      <div className="mb-10">
        <h2
          id="about-heading"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]"
        >
          INDEX / 03 / ABOUT
        </h2>
      </div>

      {/* Asymmetrical Two-Column Editorial Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Statement, Philosophy & Monogram Plate */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F5] [text-wrap:balance]">
              {PROFILE.aboutHeading}
            </h3>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#929292] max-w-[440px]">
              “{PROFILE.aboutPhilosophy}”
            </p>
          </div>

          <AboutArtwork />
        </div>

        {/* Right Column: Biography, Focus Areas & Real 9-Brand Roster */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-12 lg:pt-2">
          <div className="space-y-5 max-w-[650px]">
            {PROFILE.aboutBio.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[16px] sm:text-[17px] leading-[1.68] text-[#D8D8D8]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Current Focus Areas */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262] mb-3.5">
              Focus Areas
            </p>
            <div className="flex flex-wrap gap-2">
              {PROFILE.aboutInterests.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center rounded-full border border-[#252525] bg-[#101010] px-3.5 py-1.5 text-[11px] text-[#B8B8B8]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Brands Worked With — 3 Sector Ledger */}
          <div className="border-t border-[#252525] pt-8">
            <div className="flex items-baseline justify-between mb-6">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]">
                Selected Brands Worked With
              </h4>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#626262] tabular-nums">
                09 Partners
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {BRAND_ROSTER.map((group) => (
                <div key={group.sector}>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#929292] pb-2.5 border-b border-[#252525]">
                    {group.sector}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {group.brands.map((brand) => (
                      <li
                        key={brand}
                        className="text-[13.5px] leading-[1.4] text-[#E8E8E8]"
                      >
                        {brand}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
