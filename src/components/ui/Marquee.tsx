import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  reverse?: boolean;
  durationSec?: number;
  className?: string;
  gapClassName?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  reverse = false,
  durationSec = 32,
  className = '',
  gapClassName = 'gap-8',
}) => {
  return (
    <div className={`marquee-wrapper mask-fade-x overflow-hidden ${className}`}>
      <div
        className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}
        style={{ '--marquee-duration': `${durationSec}s` } as React.CSSProperties}
      >
        <div className={`flex shrink-0 items-center pr-8 ${gapClassName}`}>
          {children}
        </div>
        <div className={`flex shrink-0 items-center pr-8 ${gapClassName}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};
