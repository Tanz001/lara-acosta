import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  HERO_POSTS,
  PRESS_LOGOS,
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_URL,
} from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';
import { LinkedInPostCard } from '../ui/LinkedInPostCard';

gsap.registerPlugin(ScrollTrigger);

interface FinalCtaSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ sectionRef }) => {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !spotRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spotRef.current,
        { opacity: 0.2, scale: 0.85 },
        {
          opacity: 0.9,
          scale: 1.08,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      data-stage="dark"
      className="relative overflow-hidden bg-[#0B0B0C] pb-20 pt-28 text-white sm:pb-24 sm:pt-36"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      {/* Overhead ember spotlight sweep */}
      <div
        ref={spotRef}
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[960px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(255,90,44,0.34) 0%, rgba(255,138,61,0.12) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Drifting translucent LinkedIn post cards in background */}
      <div className="pointer-events-none absolute -left-16 top-24 hidden w-[280px] -rotate-6 opacity-[0.14] lg:block" aria-hidden="true">
        <LinkedInPostCard post={HERO_POSTS[0]} theme="dark" liveTick={false} compact />
      </div>
      <div className="pointer-events-none absolute -right-14 bottom-28 hidden w-[280px] rotate-6 opacity-[0.14] lg:block" aria-hidden="true">
        <LinkedInPostCard post={HERO_POSTS[2]} theme="dark" liveTick={false} compact />
      </div>

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8">
        <p className="font-mono-data text-[11px] uppercase tracking-[0.2em] text-[#FF8A3D]">
          The Known Club · Free Training
        </p>

        <h2 className="mt-5 font-display text-[clamp(3rem,8.5vw,7rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-white">
          Ready to be <span className="text-ember-gradient">known?</span>
        </h2>

        <p className="mx-auto mt-6 max-w-lg text-[17px] text-white/75">
          Free. No fluff. Guaranteed in writing.
        </p>

        <div className="mt-10 flex justify-center">
          <MagneticButton
            href={PRIMARY_CTA_URL}
            target="_blank"
            cursorLabel="Watch"
            strength={12}
            className="inline-flex items-center gap-3 rounded-full bg-[#FF5A2C] px-9 py-5 text-base font-bold text-white shadow-[0_24px_60px_-10px_rgba(255,90,44,0.6)] transition-colors hover:bg-[#FF6C42] sm:text-lg"
          >
            <span>{PRIMARY_CTA_LABEL}</span>
            <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
          </MagneticButton>
        </div>

        <p className="mt-4 font-mono-data text-[11px] text-white/45">
          Terms explained in the training.
        </p>

        {/* Faint press logos row */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-white/35">
          {PRESS_LOGOS.slice(0, 6).map((logo) => (
            <span key={logo.name} className={`font-display text-sm sm:text-base ${logo.style}`}>
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
