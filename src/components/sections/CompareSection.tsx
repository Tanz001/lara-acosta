import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, X, Check } from 'lucide-react';

const OLD_WAY_ITEMS = [
  'Hours staring at a blank doc every week',
  'Posting random topics hoping one sticks',
  'Generic AI voice that sounds like everyone else',
  'Vanity likes from peers, not buyers',
  'No predictable inbound pipeline',
];

const KNOWN_WAY_ITEMS = [
  'Sharp, niche-owned positioning around outcomes',
  'Posts that sound unmistakably like you',
  'Right decision-makers actually see your work',
  'Short stories that build real trust',
  'Inbound DMs and warm conversations',
];

export const CompareSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [metricView, setMetricView] = useState<'hours' | 'inbound'>('hours');

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    // Magnetic snapping near 0, 50, 100
    if (pct < 8) pct = 0;
    else if (pct > 92) pct = 100;
    else if (Math.abs(pct - 50) < 4) pct = 50;
    setSplit(pct);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <section className="relative bg-[#FBF8F3] py-24 sm:py-32">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
            Posting more vs posting right
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
            Drag to compare the old way with The Known way.
          </h2>
        </div>

        {/* Interactive wipe card */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          data-cursor="Drag"
          className="relative mt-12 min-h-[420px] select-none overflow-hidden rounded-[28px] border border-[#E4D9C6] bg-white shadow-[0_26px_64px_-24px_rgba(42,30,18,0.14)] touch-none sm:min-h-[400px]"
        >
          {/* Base Layer: The Known way (right / vibrant) */}
          <div className="flex h-full min-h-[420px] flex-col justify-between bg-gradient-to-br from-white via-[#FBF8F3] to-[#F3ECE1] p-7 sm:min-h-[400px] sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="ml-auto max-w-md text-right">
                <p className="font-mono-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF5A2C]">
                  The Known way
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                  Known for specific outcomes.
                </h3>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <svg viewBox="0 0 280 120" className="h-28 w-full" aria-label="Rising momentum chart">
                  <defs>
                    <linearGradient id="knownFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#FF5A2C" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#FF5A2C" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 105 C 70 98, 120 78, 175 48 C 215 26, 248 18, 270 12 L 270 112 L 10 112 Z"
                    fill="url(#knownFill)"
                  />
                  <path
                    d="M 10 105 C 70 98, 120 78, 175 48 C 215 26, 248 18, 270 12"
                    fill="none"
                    stroke="#FF5A2C"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="font-mono-data text-[10.5px] text-[#5C574F]">
                  Illustrative demand curve
                </p>
              </div>
              <ul className="space-y-2.5 md:col-span-7 md:ml-auto">
                {KNOWN_WAY_ITEMS.map((item) => (
                  <li key={item} className="flex items-center justify-end gap-2.5 text-right text-[14.5px] font-medium text-[#111111]">
                    <span>{item}</span>
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5A2C]/15 text-[#FF5A2C]">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Clipped Overlay Layer: The old way (left / greyed) */}
          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-[#ECEAE4] p-7 text-[#5C574F] sm:p-10"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          >
            <div className="max-w-md">
              <p className="font-mono-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C574F]">
                The old way
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#2A2A2D] sm:text-3xl">
                Busy posting. Still invisible.
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <ul className="space-y-2.5 md:col-span-7">
                {OLD_WAY_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-[14.5px] text-[#5C574F]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D9D5CC] text-[#5C574F]">
                      <X className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="md:col-span-5">
                <svg viewBox="0 0 280 120" className="h-28 w-full" aria-label="Flat chart">
                  <path
                    d="M 10 88 C 60 82, 110 92, 170 84 C 215 79, 248 86, 270 85"
                    fill="none"
                    stroke="#8E8B84"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="font-mono-data text-[10.5px] text-[#5C574F]">
                  Illustrative flat reach
                </p>
              </div>
            </div>
          </div>

          {/* Draggable divider handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#FF5A2C]"
            style={{ left: `${split}%` }}
          >
            <button
              type="button"
              role="slider"
              aria-label="Compare old way and The Known way"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(split)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') setSplit((s) => Math.max(0, s - 10));
                if (e.key === 'ArrowRight') setSplit((s) => Math.min(100, s + 10));
              }}
              className="pointer-events-auto absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full bg-[#FF5A2C] text-white shadow-[0_10px_28px_rgba(255,90,44,0.45)] active:cursor-grabbing"
            >
              <GripVertical className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Toggle bars underneath */}
        <div className="mx-auto mt-10 max-w-2xl rounded-[24px] border border-[#E4D9C6] bg-white p-6 shadow-[0_12px_32px_-16px_rgba(42,30,18,0.1)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-full bg-[#F3ECE1] p-1">
              <button
                type="button"
                onClick={() => setMetricView('hours')}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  metricView === 'hours' ? 'bg-white text-[#111111] shadow-sm' : 'text-[#5C574F]'
                }`}
              >
                Hours per week
              </button>
              <button
                type="button"
                onClick={() => setMetricView('inbound')}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  metricView === 'inbound' ? 'bg-white text-[#111111] shadow-sm' : 'text-[#5C574F]'
                }`}
              >
                Inbound conversations
              </button>
            </div>
            <span className="font-mono-data text-[10.5px] text-[#5C574F]">
              Illustrative comparison
            </span>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#5C574F]">
                <span>The old way</span>
                <span className="font-mono-data">
                  {metricView === 'hours' ? 'Heavy weekly lift' : 'Unpredictable'}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#F3ECE1]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: metricView === 'hours' ? 0.88 : 0.2 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full origin-left rounded-full bg-[#9E9A92]"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#111111]">
                <span>The Known way</span>
                <span className="font-mono-data text-[#FF5A2C]">
                  {metricView === 'hours' ? 'Minimal founder time' : 'Compounding inbound'}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#F3ECE1]">
                <motion.div
                  initial={false}
                  animate={{ scaleX: metricView === 'hours' ? 0.22 : 0.9 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#FF5A2C] to-[#FF8A3D]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
