import React, { useState } from 'react';
import {
  Crown,
  BookOpen,
  Users,
  Mail,
  Youtube,
  Mic,
  ArrowUpRight,
} from 'lucide-react';
import { ECOSYSTEM_OFFERS } from '../../data/siteData';

const OFFER_ICONS: Record<string, React.ReactNode> = {
  'known-club': <Crown className="h-5 w-5" strokeWidth={1.5} />,
  academy: <BookOpen className="h-5 w-5" strokeWidth={1.5} />,
  mentorship: <Users className="h-5 w-5" strokeWidth={1.5} />,
  newsletter: <Mail className="h-5 w-5" strokeWidth={1.5} />,
  youtube: <Youtube className="h-5 w-5" strokeWidth={1.5} />,
  speaking: <Mic className="h-5 w-5" strokeWidth={1.5} />,
};

interface SpotlightCardProps {
  offer: (typeof ECOSYSTEM_OFFERS)[number];
  className?: string;
}

const SpotlightOfferCard: React.FC<SpotlightCardProps> = ({ offer, className = '' }) => {
  const [pos, setPos] = useState({ x: 50, y: 50, hover: false });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hover: true,
    });
  };

  const innerContent = (
    <>
      {/* Cursor spotlight gradient */}
      <span
        className="pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300"
        style={{
          opacity: pos.hover ? 1 : 0,
          background: `radial-gradient(320px circle at ${pos.x}% ${pos.y}%, rgba(255,90,44,0.12), transparent 65%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        <div>
          <div className="flex items-start justify-between gap-4">
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                offer.featured
                  ? 'bg-[#FF5A2C] text-white'
                  : 'border border-[#E4D9C6] bg-[#FBF8F3] text-[#111111]'
              }`}
            >
              {OFFER_ICONS[offer.id]}
            </span>
            <span className="font-mono-data text-[10.5px] uppercase tracking-[0.08em] text-[#5C574F]">
              Best for: {offer.bestFor}
            </span>
          </div>

          <h3
            className={`mt-6 font-display font-bold tracking-[-0.025em] text-[#111111] ${
              offer.featured ? 'text-3xl sm:text-4xl' : 'text-2xl'
            }`}
          >
            {offer.title}
          </h3>
          <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-[#5C574F]">
            {offer.tagline}
          </p>

          {/* Mini preview slides up softly on hover */}
          <div className="mt-5 flex flex-wrap gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
            {offer.previewItems.map((preview) => (
              <span
                key={preview}
                className="rounded-lg bg-[#F3ECE1] px-2.5 py-1 font-mono-data text-[10.5px] text-[#2A2A2D]"
              >
                {preview}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E4D9C6]/80 pt-4">
          <span
            className={`text-sm font-semibold ${
              offer.featured ? 'text-[#FF5A2C]' : 'text-[#111111] group-hover:text-[#FF5A2C]'
            } transition-colors`}
          >
            {offer.cta}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-[#111111] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF5A2C]"
            strokeWidth={1.75}
          />
        </div>
      </div>
    </>
  );

  if (offer.featured) {
    return (
      <div className={`ember-border-glow relative overflow-hidden rounded-[28px] p-[1.5px] ${className}`}>
        <a
          href={offer.href}
          target={offer.external ? '_blank' : undefined}
          rel={offer.external ? 'noopener noreferrer' : undefined}
          onMouseMove={handleMove}
          onMouseLeave={() => setPos((p) => ({ ...p, hover: false }))}
          data-cursor="Open"
          className="group relative block h-full overflow-hidden rounded-[26.5px] bg-white p-7 sm:p-9"
        >
          {innerContent}
        </a>
      </div>
    );
  }

  return (
    <a
      href={offer.href}
      target={offer.external ? '_blank' : undefined}
      rel={offer.external ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, hover: false }))}
      data-cursor="Open"
      className={`group relative block overflow-hidden rounded-[28px] border border-[#E4D9C6] bg-white p-7 shadow-[0_14px_40px_-20px_rgba(42,30,18,0.12)] transition-colors hover:border-[#D9CDB8] ${className}`}
    >
      {innerContent}
    </a>
  );
};

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecosystem" className="relative bg-[#FBF8F3] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
            Work with Lara
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
            The ecosystem built around one channel.
          </h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-[#5C574F]">
            Whether you want my team writing for you, the frameworks to do it yourself, or weekly ideas in your inbox — start where you are.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[0]} className="md:col-span-2 lg:col-span-7 lg:row-span-2" />
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[1]} className="lg:col-span-5" />
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[2]} className="lg:col-span-5" />
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[3]} className="lg:col-span-4" />
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[4]} className="lg:col-span-4" />
          <SpotlightOfferCard offer={ECOSYSTEM_OFFERS[5]} className="lg:col-span-4" />
        </div>
      </div>
    </section>
  );
};
