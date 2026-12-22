import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-28 border-t border-[#252525]"
    >
      <div className="mb-8">
        <h2
          id="contact-heading"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262]"
        >
          INDEX / 05 / GET IN TOUCH
        </h2>
      </div>

      <div className="max-w-[960px]">
        <h3 className="font-display text-[clamp(2.25rem,5.6vw,4.6rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#F5F5F5] [text-wrap:balance]">
          Have something interesting in mind?
        </h3>

        <p className="mt-6 max-w-[560px] text-[15px] sm:text-[16px] leading-[1.65] text-[#929292]">
          {PROFILE.availability} Reach out for Instagram campaigns, thumbnail systems, packaging &amp; menus, or video editing collaborations.
        </p>

        {/* Primary Email Trigger + One-Click Copy */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="group inline-flex items-center gap-2.5 font-display text-[clamp(1.2rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em] text-[#F5F5F5] border-b border-[#404040] pb-1.5 transition-colors hover:border-[#F5F5F5] w-fit"
          >
            <span>{PROFILE.email}</span>
            <ArrowUpRight
              size={20}
              strokeWidth={1.6}
              className="text-[#929292] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5F5F5]"
            />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-[#252525] bg-[#101010] px-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C8C8C8] transition-colors hover:border-[#4a4a4a] hover:bg-[#1C1C1C] hover:text-[#F5F5F5] cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={13} strokeWidth={1.8} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} strokeWidth={1.6} />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Social Links Ledger */}
        <div className="mt-14 border-t border-[#252525] pt-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-1 transition-colors"
            >
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#626262] group-hover:text-[#F5F5F5] transition-colors">
                {social.label}
                <ArrowUpRight size={11} className="opacity-60 group-hover:opacity-100" />
              </span>
              <span className="text-[13px] text-[#C8C8C8] group-hover:text-[#F5F5F5] transition-colors truncate">
                {social.handle}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
