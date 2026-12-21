import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Award, Play, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  HERO_POSTS,
  PRESS_LOGOS,
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_URL,
} from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';
import { LinkedInPostCard } from '../ui/LinkedInPostCard';
import { Marquee } from '../ui/Marquee';
import { PlaceholderSlot } from '../ui/PlaceholderSlot';

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardLayer1Ref = useRef<HTMLDivElement>(null);
  const cardLayer2Ref = useRef<HTMLDivElement>(null);
  const cardLayer3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !sectionRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Masked line-by-line headline reveal
      gsap.from('.hero-line', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
      });

      gsap.from('.hero-arch', {
        scale: 0.92,
        opacity: 0,
        duration: 1.0,
        delay: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.hero-float-card', {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        delay: 0.42,
        ease: 'power3.out',
      });

      // Draw hand-drawn orange highlighter swipe after headline lands
      gsap.fromTo(
        '.hero-highlight-path',
        { strokeDashoffset: 340 },
        { strokeDashoffset: 0, duration: 0.95, delay: 0.75, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleParallax = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (cardLayer1Ref.current) {
      cardLayer1Ref.current.style.transform = `translate3d(${nx * -22}px, ${ny * -14}px, 0)`;
    }
    if (cardLayer2Ref.current) {
      cardLayer2Ref.current.style.transform = `translate3d(${nx * 18}px, ${ny * 12}px, 0)`;
    }
    if (cardLayer3Ref.current) {
      cardLayer3Ref.current.style.transform = `translate3d(${nx * -12}px, ${ny * 16}px, 0)`;
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleParallax}
      className="relative overflow-hidden bg-[#FBF8F3] pt-10 sm:pt-14"
    >
      {/* Subtle architectural grid lines & warm radial accent */}
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-10%] top-[6%] h-[560px] w-[560px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,90,44,0.16) 0%, rgba(255,138,61,0.06) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* Left asymmetrical column */}
        <div className="lg:col-span-7">
          {/* Eyebrow chips */}
          <div className="hero-fade flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CDB8] bg-white/80 px-3 py-1 font-mono-data text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#111111]">
              <Award className="h-3.5 w-3.5 text-[#FF5A2C]" strokeWidth={1.5} />
              #1 UK Female Creator
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CDB8] bg-white/80 px-3 py-1 font-mono-data text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#111111]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A2C]" strokeWidth={1.5} />
              Forbes 30 Under 30
            </span>
          </div>

          {/* Fluid hero headline */}
          <h1 className="mt-6 font-display text-[clamp(2.65rem,6.4vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#111111]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Personal branding</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">
                that{' '}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">moves the needle</span>
                  <svg
                    className="pointer-events-none absolute -bottom-1 -left-2 -right-2 z-0 h-[58%] w-[calc(100%+16px)]"
                    viewBox="0 0 320 44"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="hero-highlight-path"
                      d="M8 28 C 70 16, 220 12, 312 22"
                      stroke="#FF5A2C"
                      strokeOpacity="0.34"
                      strokeWidth="26"
                      strokeLinecap="round"
                      strokeDasharray="340"
                      strokeDashoffset="340"
                    />
                  </svg>
                </span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block text-[#5C574F]">
                online <span className="text-ember-gradient">(and offline).</span>
              </span>
            </span>
          </h1>

          {/* Subhead */}
          <p className="hero-fade mt-6 max-w-xl text-[16.5px] leading-[1.6] text-[#2A2A2D] sm:text-[18px]">
            I deleted my LinkedIn, started from zero and built three businesses on it. My team helps business owners own their niche without spending hours writing posts.
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href={PRIMARY_CTA_URL}
              target="_blank"
              cursorLabel="Watch"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5A2C] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_16px_34px_-10px_rgba(255,90,44,0.52)] transition-colors hover:bg-[#E4573D]"
            >
              <span>{PRIMARY_CTA_LABEL}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </MagneticButton>

            <MagneticButton
              href="#media"
              cursorLabel="Play"
              strength={8}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9CDB8] bg-white/85 px-6 py-4 text-[15px] font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
            >
              <Play className="h-4 w-4 text-[#FF5A2C]" strokeWidth={1.75} />
              <span>Subscribe on YouTube</span>
            </MagneticButton>
          </div>

          {/* Social proof row */}
          <div className="hero-fade mt-7 flex flex-wrap items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {['MK', 'JR', 'AL', 'DS'].map((initials, idx) => (
                <div
                  key={initials}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FBF8F3] font-mono-data text-[10px] font-semibold text-[#111111]"
                  style={{
                    backgroundColor: ['#E8DCC8', '#F3ECE1', '#D9CDB8', '#FF8A3D'][idx],
                    color: idx === 3 ? '#FFFFFF' : '#111111',
                  }}
                >
                  {initials}
                </div>
              ))}
            </div>
            <p className="text-[13px] text-[#5C574F]">
              Trusted by <strong className="font-semibold text-[#111111]">5,000+</strong> creators and founders
              <span className="ml-2 font-mono-data text-[10.5px] text-[#5C574F]/80">
                (verify avatars)
              </span>
            </p>
          </div>
        </div>

        {/* Right visual arch + floating LinkedIn cards */}
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <div className="relative mx-auto flex min-h-[460px] w-full max-w-[430px] items-end justify-center pt-10 sm:min-h-[540px]">
            {/* Rounded arch frame overflowing top slightly */}
            <div className="hero-arch relative h-[430px] w-[320px] sm:h-[500px] sm:w-[370px]">
              <PlaceholderSlot
                variant="portrait-ember"
                label="Replace: portrait"
                sublabel="Lara Acosta · London (overflow arch top)"
                className="h-full w-full rounded-b-[32px] rounded-t-[200px] shadow-[0_32px_80px_-24px_rgba(255,90,44,0.42)]"
              />
            </div>

            {/* Bobbing 370K+ followers chip */}
            <div
              ref={cardLayer3Ref}
              className="hero-float-card absolute -top-1 right-0 z-30 transition-transform duration-300 ease-out sm:-right-4"
            >
              <div className="animate-bob-slow rounded-2xl border border-[#E4D9C6] bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(42,30,18,0.18)] backdrop-blur-md">
                <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.03em] text-[#111111] tabular-nums">
                  370K+
                </p>
                <p className="mt-1 font-mono-data text-[10px] text-[#5C574F]">
                  followers · update with latest
                </p>
              </div>
            </div>

            {/* Floating LinkedIn card #1 (left) */}
            <div
              ref={cardLayer1Ref}
              className="hero-float-card absolute -left-2 bottom-20 z-30 hidden w-[250px] -rotate-3 transition-transform duration-300 ease-out sm:block xl:-left-16"
            >
              <div className="animate-bob-alt">
                <LinkedInPostCard post={HERO_POSTS[0]} compact />
              </div>
            </div>

            {/* Floating LinkedIn card #2 (bottom-right) */}
            <div
              ref={cardLayer2Ref}
              className="hero-float-card absolute -bottom-5 right-0 z-30 w-[235px] rotate-2 transition-transform duration-300 ease-out sm:-right-6"
            >
              <div className="animate-bob-slow">
                <LinkedInPostCard post={HERO_POSTS[1]} compact />
              </div>
            </div>
          </div>

          {/* Mobile compact LinkedIn post card */}
          <div className="mt-10 sm:hidden">
            <LinkedInPostCard post={HERO_POSTS[0]} compact />
          </div>
        </div>
      </div>

      {/* Bottom beige "As seen in" logo marquee */}
      <div className="border-t border-[#E4D9C6]/80 bg-[#F3ECE1] py-7">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-4 px-5 sm:flex-row sm:gap-8 sm:px-8">
          <span className="shrink-0 font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
            As seen in
          </span>
          <div className="w-full min-w-0 flex-1">
            <Marquee durationSec={34} gapClassName="gap-10">
              {PRESS_LOGOS.map((logo) => (
                <span
                  key={logo.name}
                  className={`whitespace-nowrap font-display text-lg text-[#2A2A2D]/75 transition-colors hover:text-[#111111] sm:text-xl ${logo.style}`}
                >
                  {logo.name}
                </span>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
};
