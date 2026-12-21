import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { RESULT_CARDS, WALL_OF_LOVE_COL_A, WALL_OF_LOVE_COL_B } from '../../data/siteData';
import { PlaceholderSlot } from '../ui/PlaceholderSlot';

interface ResultsSectionProps {
  onOpenVideo: () => void;
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ onOpenVideo }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <section id="results" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              Results &amp; social proof
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              Built for real operators, not vanity metrics.
            </h2>
          </div>
          <p className="font-mono-data text-[10.5px] text-[#5C574F]">
            Replace with real client data
          </p>
        </div>

        {/* Bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Featured video testimonial */}
          <div
            onMouseMove={(e) => {
              if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
              const r = e.currentTarget.getBoundingClientRect();
              setTilt({
                rx: ((e.clientY - r.top) / r.height - 0.5) * -5,
                ry: ((e.clientX - r.left) / r.width - 0.5) * 6,
              });
            }}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="surface-card-beige flex flex-col justify-between p-6 lg:col-span-7"
          >
            <button
              type="button"
              onClick={onOpenVideo}
              data-cursor="Play"
              className="group relative aspect-video w-full overflow-hidden rounded-[20px] text-left"
            >
              <PlaceholderSlot
                variant="video-light"
                label="Replace: featured client video"
                sublabel="Replace with real client data"
                showPlay
                className="h-full w-full"
              />
            </button>
            <div className="mt-6">
              <p className="font-mono-data text-[10.5px] uppercase tracking-[0.12em] text-[#FF5A2C]">
                Featured case study · Placeholder
              </p>
              <p className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-[#111111]">
                “Replace with verified client story showing before-and-after inbound demand on LinkedIn.”
              </p>
              <p className="mt-3 text-sm text-[#5C574F]">
                Replace: Client Name · Role &amp; Company
              </p>
            </div>
          </div>

          {/* Right DM screenshot stack */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {[
              {
                title: 'Replace: LinkedIn DM screenshot 01',
                body: '“Replace with real DM from a prospect reaching out after reading a client’s post.”',
              },
              {
                title: 'Replace: LinkedIn DM screenshot 02',
                body: '“Replace with real feedback message highlighting time saved and profile views.”',
              },
            ].map((dm) => (
              <div key={dm.title} className="surface-card-light flex flex-1 flex-col justify-between p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111]">
                    <MessageCircle className="h-4 w-4 text-[#0A66C2]" strokeWidth={1.75} />
                    <span>{dm.title}</span>
                  </span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-[9px] font-bold text-white">
                    in
                  </span>
                </div>
                <p className="mt-4 rounded-2xl bg-[#FBF8F3] p-4 text-[14.5px] leading-relaxed text-[#2A2A2D]">
                  {dm.body}
                </p>
                <p className="mt-3 font-mono-data text-[10px] text-[#5C574F]">
                  Replace with real client data
                </p>
              </div>
            ))}
          </div>

          {/* Three client result cards */}
          {RESULT_CARDS.map((card) => (
            <article key={card.id} className="surface-card-light flex flex-col justify-between p-6 lg:col-span-4">
              <div>
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.12em] text-[#FF5A2C]">
                  {card.niche}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#111111]">
                  {card.quote}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E4D9C6] pt-4">
                <div className="grid grid-cols-2 gap-3 font-mono-data text-[11px]">
                  <div>
                    <span className="block text-[10px] text-[#5C574F]">Before</span>
                    <span className="font-medium text-[#2A2A2D]">{card.beforeStat}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#5C574F]">After</span>
                    <span className="font-semibold text-[#FF5A2C]">{card.afterStat}</span>
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#111111]">{card.name}</p>
                <p className="text-[11px] text-[#5C574F]">
                  {card.role} · {card.followersChange}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Wall of Love opposing vertical auto-scrolling columns */}
        <div className="mt-16 rounded-[32px] border border-[#E4D9C6] bg-[#FBF8F3] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-[#111111]">Wall of love</h3>
            <span className="font-mono-data text-[10.5px] text-[#5C574F]">
              Replace with real client data · Hover to pause
            </span>
          </div>

          <div className="mask-fade-y grid h-[320px] grid-cols-1 gap-4 overflow-hidden md:grid-cols-2">
            <div className="marquee-vertical-wrapper overflow-hidden">
              <div
                className="marquee-vertical-track space-y-4"
                style={{ '--marquee-v-duration': '28s' } as React.CSSProperties}
              >
                {[...WALL_OF_LOVE_COL_A, ...WALL_OF_LOVE_COL_A].map((item, i) => (
                  <div key={`${item.name}-${i}`} className="rounded-[20px] border border-[#E4D9C6] bg-white p-5">
                    <p className="text-[14px] leading-relaxed text-[#2A2A2D]">{item.text}</p>
                    <p className="mt-3 text-xs font-semibold text-[#111111]">{item.name}</p>
                    <p className="font-mono-data text-[10px] text-[#5C574F]">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="marquee-vertical-wrapper hidden overflow-hidden md:block">
              <div
                className="marquee-vertical-track marquee-reverse space-y-4"
                style={{ '--marquee-v-duration': '30s' } as React.CSSProperties}
              >
                {[...WALL_OF_LOVE_COL_B, ...WALL_OF_LOVE_COL_B].map((item, i) => (
                  <div key={`${item.name}-${i}`} className="rounded-[20px] border border-[#E4D9C6] bg-white p-5">
                    <p className="text-[14px] leading-relaxed text-[#2A2A2D]">{item.text}</p>
                    <p className="mt-3 text-xs font-semibold text-[#111111]">{item.name}</p>
                    <p className="font-mono-data text-[10px] text-[#5C574F]">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
