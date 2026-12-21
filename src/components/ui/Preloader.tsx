import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  const finish = () => {
    if (exiting || done) return;
    setExiting(true);
    window.setTimeout(() => {
      setDone(true);
      onComplete();
    }, 620);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      onComplete();
      return;
    }

    const duration = 1450;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 1000000));
      setProgress(eased);
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        window.setTimeout(finish, 180);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="preloader-overlay"
        initial={{ y: 0 }}
        animate={exiting ? { y: '-105%', borderBottomLeftRadius: '64px', borderBottomRightRadius: '64px' } : { y: 0 }}
        transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-white px-6"
        aria-label="Loading Lara Acosta experience"
      >
        <div className="w-full max-w-md text-center">
          <p className="font-mono-data text-xs tracking-[0.16em] text-[#5C574F] uppercase">
            Lara Acosta
          </p>
          <p className="mt-4 font-display text-5xl font-bold tracking-[-0.04em] text-[#111111] tabular-nums sm:text-6xl">
            {count.toLocaleString()}
          </p>
          <p className="mt-2 font-mono-data text-[11px] uppercase tracking-[0.2em] text-[#FF5A2C]">
            impressions
          </p>

          <div className="mt-8 h-[2px] w-full overflow-hidden rounded-full bg-[#F3ECE1]">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#FF5A2C] to-[#FF8A3D]"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={finish}
          className="mt-12 font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#5C574F] underline decoration-[#D9CDB8] underline-offset-4 transition-colors hover:text-[#111111]"
        >
          Skip intro
        </button>
      </motion.div>

      {/* Curved beige curtain behind white layer */}
      <motion.div
        key="preloader-curtain"
        initial={{ y: 0 }}
        animate={exiting ? { y: '-105%', borderBottomLeftRadius: '72px', borderBottomRightRadius: '72px' } : { y: 0 }}
        transition={{ duration: 0.68, delay: 0.06, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none fixed inset-0 z-[119] bg-[#F3ECE1]"
        aria-hidden="true"
      />
    </AnimatePresence>
  );
};
