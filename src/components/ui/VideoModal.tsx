import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Play } from 'lucide-react';
import { PRIMARY_CTA_LABEL, PRIMARY_CTA_URL } from '../../data/siteData';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  duration?: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onClose,
  title = 'Free Training Preview',
  duration = '12 min',
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevActive = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      prevActive?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0C]/80 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/15 bg-[#111113] text-white shadow-[0_40px_100px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <h3 id="video-modal-title" className="font-display text-lg font-semibold">
                  {title}
                </h3>
                <p className="font-mono-data text-[11px] text-white/55">
                  Replace: embed video player · {duration}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="relative flex aspect-video flex-col items-center justify-center bg-gradient-to-br from-[#1C1B1E] to-[#0B0B0C] px-6 text-center">
              <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#FF5A2C]/20 text-[#FF5A2C] ring-1 ring-[#FF5A2C]/50">
                <Play className="ml-1 h-8 w-8 fill-current" strokeWidth={1.5} />
              </div>
              <p className="relative z-10 mt-5 max-w-md text-sm text-white/75">
                Embedded training video placeholder. Watch the full session on The Known Club portal.
              </p>
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-[#FF5A2C] px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-[#FF6C42]"
              >
                <span>{PRIMARY_CTA_LABEL}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
