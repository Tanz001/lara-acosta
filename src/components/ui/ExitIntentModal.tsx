import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { PRIMARY_CTA_LABEL, PRIMARY_CTA_URL } from '../../data/siteData';

export const ExitIntentModal: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (!isDesktop) return;
    if (sessionStorage.getItem('lara-exit-shown') === '1') return;

    const mountTime = Date.now();

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 12) return;
      // Enforce >= 10s dwell before exit intent can trigger
      if (Date.now() - mountTime < 10000) return;
      if (sessionStorage.getItem('lara-exit-shown') === '1') return;
      sessionStorage.setItem('lara-exit-shown', '1');
      setOpen(true);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0B0B0C]/70 p-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-intent-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[32px] border border-[#E4D9C6] bg-[#FBF8F3] p-8 text-[#111111] shadow-[0_36px_90px_rgba(17,17,17,0.35)] sm:p-10"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#D9CDB8] text-[#5C574F] transition-colors hover:bg-[#F3ECE1] hover:text-[#111111]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF5A2C]">
              Before you go
            </p>
            <h3
              id="exit-intent-title"
              className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em]"
            >
              One million LinkedIn impressions, guaranteed in writing.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C574F]">
              Grab the free training on how business owners in “boring” niches own their lane without spending hours writing posts.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(255,90,44,0.3)] transition-colors hover:bg-[#E4573D]"
              >
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-xs font-medium text-[#5C574F] hover:text-[#111111]"
              >
                Maybe later
              </button>
            </div>
            <p className="mt-4 font-mono-data text-[10.5px] text-[#5C574F]">
              Free. No fluff. Terms explained in the training.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
