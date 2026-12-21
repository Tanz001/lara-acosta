import React from 'react';
import { Mic, ArrowUpRight } from 'lucide-react';
import { PODCAST_APPEARANCES, PRESS_LOGOS } from '../../data/siteData';
import { Marquee } from '../ui/Marquee';

export const PressPodcastsSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
            Press &amp; podcasts
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
            Featured across business media and creator shows.
          </h2>
        </div>
      </div>

      {/* Top row logos */}
      <div className="mt-14 border-y border-[#E4D9C6] bg-[#FBF8F3] py-6">
        <Marquee durationSec={36} gapClassName="gap-12">
          {PRESS_LOGOS.map((logo) => (
            <span
              key={logo.name}
              className={`whitespace-nowrap font-display text-xl text-[#111111]/70 transition-colors hover:text-[#111111] sm:text-2xl ${logo.style}`}
            >
              {logo.name}
            </span>
          ))}
        </Marquee>
      </div>

      {/* Bottom row podcast pills moving in opposite direction */}
      <div className="mt-6">
        <Marquee reverse durationSec={38} gapClassName="gap-4">
          {PODCAST_APPEARANCES.map((ep) => (
            <span
              key={ep.show}
              className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-[#E4D9C6] bg-white px-5 py-3 text-sm font-semibold text-[#111111] shadow-[0_8px_22px_-12px_rgba(42,30,18,0.12)] transition-colors hover:border-[#FF5A2C]"
            >
              <Mic className="h-4 w-4 text-[#FF5A2C]" strokeWidth={1.75} />
              <span>{ep.show}</span>
              <span className="text-xs font-normal text-[#5C574F]">· {ep.note}</span>
              <span className="inline-flex items-center gap-0.5 font-mono-data text-[10px] uppercase tracking-[0.06em] text-[#FF5A2C] opacity-70 transition-opacity group-hover:opacity-100">
                Watch / Listen
                <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
              </span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Featured quote placeholder card */}
      <div className="mx-auto mt-14 max-w-3xl px-5 sm:px-8">
        <blockquote className="rounded-[28px] border border-[#E4D9C6] bg-[#FBF8F3] p-8 text-center sm:p-10">
          <p className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#111111] sm:text-2xl">
            “Replace with a verified quote from a press feature or podcast host highlighting Lara Acosta’s impact on LinkedIn.”
          </p>
          <footer className="mt-4 font-mono-data text-[11px] uppercase tracking-[0.1em] text-[#5C574F]">
            Replace with verified quote · Publication / Show name
          </footer>
        </blockquote>
      </div>
    </section>
  );
};
