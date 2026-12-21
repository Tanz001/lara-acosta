import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PRIMARY_CTA_LABEL, PRIMARY_CTA_URL } from '../../data/siteData';

interface TopBarNavProps {
  scrollProgress: number;
  activeSection: string;
}

export const TopBarNav: React.FC<TopBarNavProps> = ({ scrollProgress, activeSection }) => {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY) {
        setCompact(true);
      } else if (y < lastY || y < 100) {
        setCompact(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* 2px ember scroll progress bar */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[80] h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#FF5A2C] to-[#FF8A3D]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Slim announcement bar */}
      <div className="relative z-[60] w-full bg-[#111111] px-4 py-2 text-center text-[11.5px] text-white sm:text-xs">
        <a
          href={PRIMARY_CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-85"
        >
          <span className="truncate">
            Free training: 1 million LinkedIn impressions, guaranteed in writing.
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#FF8A3D]" strokeWidth={1.75} />
        </a>
      </div>

      {/* Floating glass nav pill */}
      <header
        className={`sticky top-3 z-[60] mx-auto w-full px-4 transition-all duration-300 sm:px-6 ${
          compact ? 'max-w-[960px]' : 'max-w-[1160px]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-6 rounded-full border border-[#D9CDB8]/75 bg-white/75 backdrop-blur-xl transition-all duration-300 ${
            compact
              ? 'px-4 py-2 shadow-[0_14px_34px_-12px_rgba(17,17,17,0.12)]'
              : 'px-5 py-2.5 shadow-[0_10px_30px_-14px_rgba(42,30,18,0.12)]'
          }`}
        >
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(e) => handleAnchor(e, '#top')}
            className="whitespace-nowrap shrink-0 font-display text-[17px] font-bold tracking-[-0.03em] text-[#111111]"
          >
            Lara Acosta
          </a>

          {/* Zone 2: Clean single-line links */}
          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-[13px] font-medium transition-colors ${
                    isActive ? 'text-[#111111]' : 'text-[#5C574F] hover:text-[#111111]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] origin-left rounded-full bg-[#FF5A2C] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + mobile menu button */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PRIMARY_CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Watch"
              className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#FF5A2C] px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(255,90,44,0.45)] transition-colors hover:bg-[#E4573D] sm:inline-flex"
            >
              <span>{PRIMARY_CTA_LABEL}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9CDB8] bg-white/80 text-[#111111] transition-colors hover:bg-[#F3ECE1] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" strokeWidth={1.75} /> : <Menu className="h-4 w-4" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen ivory mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#FBF8F3] px-6 pb-8 pt-24 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#111111]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-[#E4D9C6] py-3 font-display text-4xl font-bold tracking-[-0.03em] text-[#111111] transition-colors hover:text-[#FF5A2C]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="pt-6">
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-6 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-8px_rgba(255,90,44,0.5)]"
              >
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight className="h-5 w-5" strokeWidth={1.75} />
              </a>
              <p className="mt-3 text-center font-mono-data text-[11px] text-[#5C574F]">
                Free. No fluff. Terms explained in the training.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
