import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 border-t border-[#252525] py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="text-[#929292]">
            © {year} {PROFILE.name.toUpperCase()} — ALL RIGHTS RESERVED.
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span>{PROFILE.location.toUpperCase()}</span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-6">
          <div className="flex items-center gap-4">
            {PROFILE.socials.slice(0, 3).map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#626262] hover:text-[#F5F5F5] transition-colors"
              >
                {social.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#252525] bg-[#101010] px-3 py-1.5 text-[#929292] transition-colors hover:border-[#4a4a4a] hover:bg-[#1C1C1C] hover:text-[#F5F5F5] cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={11} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </footer>
  );
}
