import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PRIMARY_CTA_URL } from '../../data/siteData';

interface FooterSectionProps {
  scrollProgress: number;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ scrollProgress }) => {
  const circumference = 2 * Math.PI * 22;
  const strokeDashoffset = circumference * (1 - scrollProgress);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#FBF8F3] pt-16 text-[#111111]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-10 pb-14 sm:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <p className="font-display text-xl font-bold tracking-[-0.03em]">Lara Acosta</p>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-[#5C574F]">
              London-based entrepreneur, investor, Forbes 30 Under 30, and founder of The Known Club.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2A2A2D]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#FF5A2C]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FF5A2C]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
              Offers
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2A2A2D]">
              <li>
                <a
                  href={PRIMARY_CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors hover:text-[#FF5A2C]"
                >
                  <span>The Known Club</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition-colors hover:text-[#FF5A2C]">
                  Literally Academy
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition-colors hover:text-[#FF5A2C]">
                  LA Digital
                </a>
              </li>
              <li>
                <a href="#ecosystem" className="transition-colors hover:text-[#FF5A2C]">
                  1-to-1 Mentorship
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[#FF5A2C]">
                  Speaking &amp; Media enquiries
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
              Social
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2A2A2D]">
              {['LinkedIn', 'YouTube', 'Instagram', 'X'].map((social) => (
                <li key={social}>
                  <a
                    href="#media"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#FF5A2C]"
                  >
                    <span>{social}</span>
                    <span className="font-mono-data text-[10px] text-[#5C574F]">(update URL)</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#newsletter-form" className="transition-colors hover:text-[#FF5A2C]">
                  Newsletter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized outlined hover-fill wordmark */}
        <div className="group border-y border-[#E4D9C6] py-6 text-center">
          <a
            href="#top"
            className="text-outline-footer block select-none font-display text-[clamp(3.2rem,12.5vw,11rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
          >
            LARA ACOSTA
          </a>
        </div>

        {/* Legal row + circular back-to-top with scroll progress ring */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-8 text-xs text-[#5C574F]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© 2026 The Known Club</span>
            <a href="#top" className="transition-colors hover:text-[#111111]">
              Privacy Policy
            </a>
            <a href="#top" className="transition-colors hover:text-[#111111]">
              Terms of Service
            </a>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="relative flex h-12 w-12 items-center justify-center rounded-full text-[#111111] transition-colors hover:text-[#FF5A2C]"
          >
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="22" fill="none" stroke="#E4D9C6" strokeWidth="1.5" />
              <circle
                cx="24"
                cy="24"
                r="22"
                fill="none"
                stroke="#FF5A2C"
                strokeWidth="2"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </footer>
  );
};
