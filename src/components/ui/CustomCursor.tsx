import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [enabled, setEnabled] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest?.('[data-cursor]') as HTMLElement | null;
      setLabel(cursorEl?.dataset.cursor || '');

      const darkSection = target?.closest?.('[data-stage="dark"]');
      setOnDark(Boolean(darkSection));
    };

    const handleLeave = () => {
      mouseX = -100;
      mouseY = -100;
      setLabel('');
      setOnDark(false);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = Boolean(label);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      {/* Dark section soft ember spotlight */}
      <div
        ref={spotlightRef}
        className={`fixed left-0 top-0 h-[420px] w-[420px] rounded-full transition-opacity duration-300 ${
          onDark ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,90,44,0.14) 0%, rgba(255,138,61,0.05) 38%, transparent 70%)',
        }}
      />

      {/* Lagging ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ${
          isExpanded
            ? 'h-16 w-16 border-[#FF5A2C] bg-[#FF5A2C] text-white'
            : onDark
              ? 'h-8 w-8 border-white/40 bg-transparent'
              : 'h-8 w-8 border-[#FF5A2C]/55 bg-transparent'
        }`}
      >
        {isExpanded && (
          <span className="font-mono-data text-[10px] font-semibold uppercase tracking-[0.08em]">
            {label}
          </span>
        )}
      </div>

      {/* Inner ember dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full bg-[#FF5A2C] transition-opacity duration-150 ${
          isExpanded ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
};
