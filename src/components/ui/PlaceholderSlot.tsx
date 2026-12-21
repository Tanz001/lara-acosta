import React from 'react';
import { Image as ImageIcon, Play } from 'lucide-react';

interface PlaceholderSlotProps {
  label: string;
  sublabel?: string;
  variant?: 'portrait-ember' | 'editorial' | 'video-light' | 'video-dark';
  className?: string;
  showPlay?: boolean;
}

export const PlaceholderSlot: React.FC<PlaceholderSlotProps> = ({
  label,
  sublabel,
  variant = 'editorial',
  className = '',
  showPlay = false,
}) => {
  if (variant === 'portrait-ember') {
    return (
      <div
        className={`relative flex flex-col items-center justify-end overflow-hidden bg-gradient-to-br from-[#FF5A2C] via-[#FF7335] to-[#E4573D] ${className}`}
        role="img"
        aria-label={label}
      >
        {/* Subtle studio light arcs */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          viewBox="0 0 400 500"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="200" cy="180" r="175" stroke="white" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="180" r="115" stroke="white" strokeWidth="1" opacity="0.7" />
        </svg>

        {/* Minimalist refined editorial portrait silhouette */}
        <svg
          className="relative z-10 h-[84%] w-auto text-[#1B120E]/20"
          viewBox="0 0 320 400"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="160" cy="118" rx="54" ry="66" fill="currentColor" />
          <path
            d="M42 400C42 292 92 222 160 222C228 222 278 292 278 400H42Z"
            fill="currentColor"
          />
          <path
            d="M116 98C124 62 146 48 166 48C188 48 214 66 218 112C222 156 206 200 186 216"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/25 bg-[#111111]/65 px-3.5 py-2.5 text-center backdrop-blur-md">
          <p className="font-mono-data text-[10.5px] font-medium tracking-[0.06em] text-white">
            {label}
          </p>
          {sublabel && (
            <p className="mt-0.5 text-[10px] text-white/75">{sublabel}</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'video-dark' || variant === 'video-light') {
    const isDark = variant === 'video-dark';
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-[#1D1C1F] via-[#131316] to-[#231612]'
            : 'bg-gradient-to-br from-[#F3ECE1] via-[#E8DCC8] to-[#FBF8F3]'
        } ${className}`}
        role="img"
        aria-label={label}
      >
        <div
          className={`pointer-events-none absolute inset-0 ${
            isDark ? 'bg-grid-dark opacity-70' : 'bg-grid-light opacity-60'
          }`}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#FF5A2C]/25 blur-3xl"
          aria-hidden="true"
        />

        {showPlay && (
          <div className="play-ring-pulse relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5A2C] text-white shadow-[0_12px_32px_rgba(255,90,44,0.45)] transition-transform duration-300 group-hover:scale-105">
            <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.5} />
          </div>
        )}

        <div
          className={`absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 backdrop-blur-sm ${
            isDark
              ? 'border border-white/10 bg-black/55 text-white/80'
              : 'border border-[#D9CDB8]/70 bg-white/80 text-[#5C574F]'
          }`}
        >
          <span className="truncate font-mono-data text-[10px] tracking-[0.04em]">
            {label}
          </span>
          {sublabel && (
            <span className="shrink-0 font-mono-data text-[10px] font-medium text-[#FF5A2C]">
              {sublabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-[#F3ECE1] to-[#E8DCC8] p-4 text-center ${className}`}
      role="img"
      aria-label={label}
    >
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <ImageIcon className="relative z-10 h-6 w-6 text-[#5C574F]/65" strokeWidth={1.5} />
      <span className="relative z-10 font-mono-data text-[10.5px] font-medium text-[#5C574F]">
        {label}
      </span>
      {sublabel && (
        <span className="relative z-10 text-[10px] text-[#5C574F]/75">{sublabel}</span>
      )}
    </div>
  );
};
