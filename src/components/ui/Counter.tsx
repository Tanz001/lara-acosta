import React, { useEffect, useRef, useState } from 'react';

interface CounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  format?: (n: number) => string;
  startOnView?: boolean;
}

export const Counter: React.FC<CounterProps> = ({
  value,
  duration = 1400,
  prefix = '',
  suffix = '',
  className = '',
  format,
  startOnView = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(startOnView ? 0 : value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    const animateTo = (target: number, from: number) => {
      const startTime = performance.now();
      let rafId = 0;

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(from + (target - from) * eased));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(rafId);
    };

    if (!startOnView) {
      return animateTo(value, display);
    }

    const el = ref.current;
    if (!el) return;

    let cancel: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          cancel = animateTo(value, 0);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (cancel) cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration, startOnView]);

  const formatted = format ? format(display) : display.toLocaleString();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
