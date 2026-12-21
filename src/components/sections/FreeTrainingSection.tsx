import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_URL,
  TRAINING_DISCOVERIES,
} from '../../data/siteData';
import { PlaceholderSlot } from '../ui/PlaceholderSlot';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface FreeTrainingSectionProps {
  onOpenVideo: () => void;
}

export const FreeTrainingSection: React.FC<FreeTrainingSectionProps> = ({ onOpenVideo }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.discovery-row', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.discovery-list',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -6, ry: px * 7 });
  };

  return (
    <section
      id="training"
      ref={sectionRef}
      className="relative bg-[#F3ECE1] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Headline + 5 numbered rows */}
        <div className="lg:col-span-7">
          <p className="font-mono-data text-[11px] font-medium uppercase tracking-[0.16em] text-[#FF5A2C]">
            Free training
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.9vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#111111]">
            How business owners in ‘boring’ niches are getting 1 million LinkedIn impressions without spending hours writing posts.
          </h2>
          <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#5C574F]">
            No recycled hacks. Here is what you will walk away knowing in twelve straight minutes.
          </p>

          <div className="discovery-list mt-12 border-t border-[#D9CDB8]">
            {TRAINING_DISCOVERIES.map((item) => (
              <div
                key={item.num}
                className="discovery-row group relative overflow-hidden border-b border-[#D9CDB8] py-6 transition-colors hover:bg-white/45 sm:py-7"
              >
                {/* Sliding ember bar on hover */}
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 -translate-x-full bg-[#FF5A2C] transition-transform duration-300 ease-out group-hover:translate-x-0"
                  aria-hidden="true"
                />
                <div className="flex items-start gap-5 transition-transform duration-300 ease-out group-hover:translate-x-2.5 sm:gap-7">
                  <span className="mt-1 shrink-0 font-mono-data text-sm font-medium text-[#FF5A2C]">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#111111] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#5C574F]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right sticky glass-on-beige card */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="overflow-hidden rounded-[28px] border border-white/80 bg-white/80 p-5 shadow-[0_30px_70px_-24px_rgba(42,30,18,0.18)] backdrop-blur-xl sm:p-6"
          >
            {/* 16:9 clickable video thumbnail */}
            <button
              type="button"
              onClick={onOpenVideo}
              data-cursor="Play"
              className="group relative block aspect-video w-full overflow-hidden rounded-[20px] text-left focus-visible:outline-[#FF5A2C]"
              aria-label="Open free training preview video"
            >
              <PlaceholderSlot
                variant="video-dark"
                label="Replace: training video thumbnail"
                sublabel="12 min"
                showPlay
                className="h-full w-full"
              />
            </button>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.12em] text-[#5C574F]">
                  What you’ll learn
                </p>
                <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#2A2A2D]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                    <span>Specific outcome positioning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                    <span>Voice-first ghostwriting flow</span>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.12em] text-[#5C574F]">
                  Who it’s for
                </p>
                <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#2A2A2D]">
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                    <span>Founders &amp; partners</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                    <span>Operators in B2B niches</span>
                  </li>
                </ul>
              </div>
            </div>

            <MagneticButton
              href={PRIMARY_CTA_URL}
              target="_blank"
              cursorLabel="Watch"
              strength={8}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-6 py-4 text-[15px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(255,90,44,0.5)] transition-colors hover:bg-[#E4573D]"
            >
              <span>{PRIMARY_CTA_LABEL}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </MagneticButton>

            <p className="mt-3 text-center font-mono-data text-[11px] text-[#5C574F]">
              Free. No fluff. Guarantee explained inside.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
