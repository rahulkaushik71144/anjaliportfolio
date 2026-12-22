import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/profile';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 sm:top-5 left-0 right-0 z-40 pointer-events-none px-4">
      <div className="mx-auto flex max-w-[1440px] justify-center">
        {/* Desktop Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden sm:inline-flex items-center gap-1 rounded-full border border-[#252525] bg-[#101010]/85 px-2.5 py-1.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.02em] transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1f1f1f] text-[#F5F5F5]'
                    : 'text-[#929292] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Compact Pill Bar */}
        <div className="pointer-events-auto sm:hidden relative flex w-full max-w-[340px] items-center justify-between rounded-full border border-[#252525] bg-[#101010]/90 px-4 py-2 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
          <button
            type="button"
            onClick={() => handleNavClick('index')}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F5F5] whitespace-nowrap shrink-0"
          >
            Anjali
          </button>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('work')}
              className="text-[11px] text-[#929292] hover:text-[#F5F5F5] transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a2a] text-[#F5F5F5] transition-colors hover:bg-[#1C1C1C]"
            >
              {mobileOpen ? <X size={14} /> : <Menu size={14} />}
            </button>
          </div>

          {mobileOpen && (
            <nav
              aria-label="Mobile navigation"
              className="absolute top-[calc(100%+8px)] left-0 right-0 rounded-2xl border border-[#252525] bg-[#101010]/95 p-2 backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
            >
              <div className="flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 text-left text-[13px] transition-colors ${
                        isActive
                          ? 'bg-[#1C1C1C] text-[#F5F5F5] font-medium'
                          : 'text-[#929292] hover:bg-[#181818] hover:text-[#F5F5F5]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#929292]">
                          Active
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
