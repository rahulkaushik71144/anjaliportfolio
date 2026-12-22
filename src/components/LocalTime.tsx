import { useEffect, useState } from 'react';
import { Moon } from 'lucide-react';

function formatLocalTime(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  const offsetMin = -now.getTimezoneOffset();
  const sign = offsetMin >= 0 ? '+' : '-';
  const absOffset = Math.abs(offsetMin);
  const offHours = Math.floor(absOffset / 60);
  const offMins = absOffset % 60;
  const offsetLabel =
    offMins === 0
      ? `UTC${sign}${offHours}`
      : `UTC${sign}${offHours}:${String(offMins).padStart(2, '0')}`;

  return `LOCAL / ${hours}:${minutes} ${offsetLabel}`;
}

export function LocalTime() {
  const [timeLabel, setTimeLabel] = useState<string>(() => formatLocalTime());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLabel(formatLocalTime());
    }, 10000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262] tabular-nums whitespace-nowrap shrink-0">
          {timeLabel}
        </span>

        <div className="h-px flex-1 bg-[#252525]" aria-hidden="true" />

        <span
          className="inline-flex items-center justify-center text-[#929292] shrink-0"
          aria-hidden="true"
        >
          <Moon size={12} strokeWidth={1.5} className="ambient-rotate" />
        </span>

        <div className="h-px flex-1 bg-[#252525] hidden sm:block" aria-hidden="true" />
      </div>
    </div>
  );
}
