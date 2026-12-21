import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BORING_NICHES, NICHE_POST_CARDS } from '../../data/siteData';
import { LinkedInPostCard } from '../ui/LinkedInPostCard';

gsap.registerPlugin(ScrollTrigger);

export const BoringNicheSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const strikeRef = useRef<SVGPathElement>(null);
  const rowARef = useRef<HTMLDivElement>(null);
  const rowBRef = useRef<HTMLDivElement>(null);
  const [nicheIdx, setNicheIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setNicheIdx((prev) => (prev + 1) % BORING_NICHES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (strikeRef.current) {
        const len = strikeRef.current.getTotalLength();
        gsap.set(strikeRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(strikeRef.current, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            once: true,
          },
        });
      }

      if (rowARef.current) {
        gsap.fromTo(
          rowARef.current,
          { xPercent: -6 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      if (rowBRef.current) {
        gsap.fromTo(
          rowBRef.current,
          { xPercent: 4 },
          {
            xPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 text-center sm:px-8">
        {/* Strike-through line */}
        <div className="relative inline-block max-w-full">
          <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.7rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#111111]/45">
            My niche is too boring for LinkedIn.
          </h2>
          <svg
            className="pointer-events-none absolute -left-2 -right-2 top-1/2 h-8 w-[calc(100%+16px)] -translate-y-1/2 overflow-visible"
            viewBox="0 0 900 40"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={strikeRef}
              d="M6 24 C 240 12, 620 32, 894 16"
              stroke="#FF5A2C"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Slot-machine niche cycler */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-display text-[clamp(1.75rem,4vw,3.4rem)] font-bold leading-[1.15] tracking-[-0.03em] text-[#111111]">
          <span className="relative inline-flex h-[1.22em] min-w-[10.5ch] items-center justify-center overflow-hidden rounded-2xl bg-[#FBF8F3] px-4 text-[#FF5A2C] ring-1 ring-[#E4D9C6]">
            <AnimatePresence mode="wait">
              <motion.span
                key={BORING_NICHES[nicheIdx]}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block whitespace-nowrap"
              >
                {BORING_NICHES[nicheIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span>...is exactly why it works.</span>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-[#5C574F]">
          Less creator noise. Sharper buyer intent. When everyone else posts generic motivation, the founder explaining one real problem wins the room.
        </p>
      </div>

      {/* Opposing parallax rows of niche LinkedIn post cards */}
      <div className="mask-fade-x mt-16 space-y-5">
        <div ref={rowARef} className="flex w-max gap-5 px-4 will-change-transform">
          {[...NICHE_POST_CARDS.slice(0, 4), ...NICHE_POST_CARDS.slice(0, 2)].map((post, idx) => (
            <div key={`${post.id}-a-${idx}`} className="w-[300px] shrink-0 sm:w-[340px]">
              <LinkedInPostCard post={post} compact liveTick={false} />
            </div>
          ))}
        </div>

        <div ref={rowBRef} className="flex w-max gap-5 px-4 will-change-transform">
          {[...NICHE_POST_CARDS.slice(2), ...NICHE_POST_CARDS.slice(0, 2)].map((post, idx) => (
            <div key={`${post.id}-b-${idx}`} className="w-[300px] shrink-0 sm:w-[340px]">
              <LinkedInPostCard post={post} compact liveTick={false} />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center font-mono-data text-[10.5px] text-[#5C574F]">
        Sample posts above are illustrative niche placeholders — replace with verified client posts.
      </p>
    </section>
  );
};
