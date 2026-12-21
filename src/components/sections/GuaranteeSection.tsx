import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { GUARANTEE_TILES, PRIMARY_CTA_LABEL, PRIMARY_CTA_URL } from '../../data/siteData';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 6.9) % 84)}%`,
  delay: `${(i * 0.7) % 6}s`,
  duration: `${7 + (i % 5) * 1.4}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8)}px`,
  size: i % 3 === 0 ? 4 : 3,
}));

export const GuaranteeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrubValue, setScrubValue] = useState(1000000);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrubValue(1000000);
      return;
    }

    const proxy = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        val: 1000000,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'center 52%',
          scrub: 0.7,
          onUpdate: () => setScrubValue(Math.round(proxy.val)),
        },
      });

      gsap.from('.guarantee-tile', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.guarantee-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="guarantee"
      ref={sectionRef}
      data-stage="dark"
      className="relative overflow-hidden bg-[#0B0B0C] py-24 text-white sm:py-32"
    >
      {/* Background grid & glow */}
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-[12%] h-[480px] w-[720px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,90,44,0.22) 0%, rgba(255,138,61,0.06) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      {/* Rising subtle ember particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={p.id}
            className="ember-particle absolute bottom-12 rounded-full bg-[#FF8A3D]"
            style={
              {
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--p-delay': p.delay,
                '--p-dur': p.duration,
                '--drift-x': p.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.22em] text-[#FF8A3D]">
            Impressions
          </p>

          {/* Giant scroll-scrubbed number */}
          <div className="relative mt-2 inline-block">
            <p className="font-display text-[clamp(3.3rem,10.5vw,8.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-ember-gradient tabular-nums">
              {scrubValue.toLocaleString()}
            </p>

            {/* Rotating circular seal badge */}
            <div
              className="seal-spin absolute -right-4 -top-6 hidden h-28 w-28 sm:block md:-right-16 md:-top-8"
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <defs>
                  <path
                    id="guaranteeSealPath"
                    d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                  />
                </defs>
                <circle cx="60" cy="60" r="56" fill="rgba(255,90,44,0.08)" stroke="rgba(255,90,44,0.45)" strokeWidth="1" />
                <text fill="#FF8A3D" fontSize="9.2" fontFamily="JetBrains Mono, monospace" letterSpacing="2.2">
                  <textPath href="#guaranteeSealPath">
                    GUARANTEED IN WRITING • 1M IMPRESSIONS •
                  </textPath>
                </text>
                <circle cx="60" cy="60" r="6" fill="#FF5A2C" />
              </svg>
            </div>
          </div>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            Guaranteed in writing. Or you pay nothing.
          </h2>
          <p className="mx-auto mt-4 font-mono-data text-[11px] text-white/55">
            Terms explained in the training.
          </p>
        </div>

        {/* Three glass tiles */}
        <div className="guarantee-grid mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
          {GUARANTEE_TILES.map((tile, i) => (
            <div
              key={tile.title}
              className="guarantee-tile surface-card-dark group relative overflow-hidden p-7 transition-colors hover:border-[#FF5A2C]/45"
            >
              <span
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FF5A2C]/12 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <span className="font-mono-data text-xs text-[#FF8A3D]">0{i + 1}</span>
              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-white">
                {tile.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                {tile.body}
              </p>
              <p className="mt-5 font-mono-data text-[10px] uppercase tracking-[0.1em] text-white/40">
                [{tile.flag}]
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <MagneticButton
            href={PRIMARY_CTA_URL}
            target="_blank"
            cursorLabel="Watch"
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5A2C] px-7 py-4 text-[15px] font-semibold text-white shadow-[0_18px_40px_-10px_rgba(255,90,44,0.5)] transition-colors hover:bg-[#FF6C42]"
          >
            <span>{PRIMARY_CTA_LABEL}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
