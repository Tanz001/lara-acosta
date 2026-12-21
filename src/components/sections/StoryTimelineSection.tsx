import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TIMELINE_PANELS } from '../../data/siteData';
import { PlaceholderSlot } from '../ui/PlaceholderSlot';

gsap.registerPlugin(ScrollTrigger);

const QUOTE_WORDS =
  'LinkedIn is the biggest networking conference in the world that never sleeps.'.split(' ');

export const StoryTimelineSection: React.FC = () => {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current;
      const wrap = wrapRef.current;
      if (!track || !wrap) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${Math.max(1800, track.scrollWidth - window.innerWidth)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });
    });

    return () => mm.revert();
  }, []);

  const highlightedWords = Math.round(progress * (QUOTE_WORDS.length + 4) - 2);

  return (
    <section
      id="story"
      ref={wrapRef}
      className="relative overflow-hidden bg-white py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      {/* Top horizontal progress bar with traveling ember dot */}
      <div className="mx-auto mb-8 w-full max-w-[1320px] px-5 sm:px-8 lg:mb-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              Meet Lara · The story
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              I deleted everything and started from zero.
            </h2>
          </div>
          <p className="hidden font-mono-data text-[11px] text-[#5C574F] lg:block">
            Scroll to move through 2022 → Now
          </p>
        </div>

        <div className="relative mt-6 hidden h-[2px] w-full bg-[#E4D9C6] lg:block" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#FF5A2C]"
            style={{ transform: `scaleX(${progress})` }}
          />
          <span
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#FF5A2C] ring-4 ring-[#FF5A2C]/20"
            style={{ left: `calc(${progress * 100}% - 6px)` }}
          />
        </div>
      </div>

      {/* Track: horizontal on desktop pinned scrub, smooth scroll-snap row on mobile */}
      <div className="overflow-x-auto px-5 pb-6 lg:overflow-visible lg:px-0 lg:pb-0">
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 lg:pl-[max(2rem,calc((100vw-1320px)/2+2rem))] lg:pr-24"
        >
          {/* Intro Portrait Panel */}
          <article className="flex w-[84vw] max-w-[380px] shrink-0 flex-col justify-between rounded-[28px] border border-[#E4D9C6] bg-[#FBF8F3] p-6 sm:w-[400px]">
            <PlaceholderSlot
              variant="editorial"
              label="Replace: Lara portrait"
              sublabel="London · MSc Digital Marketing, Univ. of Exeter"
              className="aspect-[4/3] w-full rounded-[20px]"
            />
            <div className="mt-5">
              <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#FF5A2C]">
                From zero in May 2022
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#2A2A2D]">
                Entrepreneur, investor, Forbes 30 Under 30 (Media &amp; Marketing) and #1 UK female LinkedIn creator. Three businesses built directly from sharing honest lessons online.
              </p>
            </div>
          </article>

          {/* Story panels */}
          {TIMELINE_PANELS.map((panel, i) => (
            <article
              key={`${panel.year}-${panel.month}`}
              className="flex w-[84vw] max-w-[400px] shrink-0 flex-col justify-between rounded-[28px] border border-[#E4D9C6] bg-white p-6 shadow-[0_18px_46px_-20px_rgba(42,30,18,0.12)] sm:w-[420px]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-outline-taupe font-display text-5xl font-extrabold leading-none tracking-[-0.04em] sm:text-6xl">
                    {panel.year}
                  </span>
                  <span className="font-mono-data text-[10.5px] uppercase tracking-[0.1em] text-[#5C574F]">
                    0{i + 1} · {panel.month}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-snug tracking-[-0.025em] text-[#111111]">
                  {panel.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5C574F]">
                  {panel.body}
                </p>

                <PlaceholderSlot
                  variant="editorial"
                  label={panel.slotLabel}
                  className="mt-5 h-32 w-full rounded-[18px]"
                />
              </div>

              {/* LinkedIn-style milestone card */}
              <div className="mt-5 rounded-[18px] border border-[#E4D9C6] bg-[#FBF8F3] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#111111]">
                    {panel.milestoneAuthor}
                  </span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[9px] font-bold text-white">
                    in
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-snug text-[#2A2A2D]">
                  {panel.milestoneText}
                </p>
                <p className="mt-2 font-mono-data text-[10px] font-medium text-[#FF5A2C]">
                  {panel.milestoneMetric}
                </p>
              </div>
            </article>
          ))}

          {/* Pull-quote closing panel */}
          <article className="flex w-[88vw] max-w-[540px] shrink-0 flex-col justify-center rounded-[28px] border border-[#E4D9C6] bg-[#F3ECE1] p-8 sm:w-[540px] sm:p-12">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              Core philosophy
            </p>
            <blockquote className="mt-5 font-display text-3xl font-bold leading-[1.14] tracking-[-0.03em] sm:text-4xl">
              {QUOTE_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`mr-[0.26em] inline-block transition-colors duration-300 ${
                    idx <= highlightedWords || progress === 0 ? 'text-[#111111]' : 'text-[#111111]/28'
                  }`}
                >
                  {word}
                </span>
              ))}
            </blockquote>
            <p className="mt-6 text-[14.5px] text-[#5C574F]">
              — Lara Acosta · London, UK
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};
