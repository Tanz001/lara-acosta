import React from 'react';
import { NUMBERS_BAND } from '../../data/siteData';
import { Counter } from '../ui/Counter';

export const NumbersBandSection: React.FC = () => {
  return (
    <section
      data-stage="dark"
      className="relative overflow-hidden bg-[#0B0B0C] py-20 text-white sm:py-24"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {NUMBERS_BAND.map((stat) => (
            <div key={stat.label} className="py-8 sm:px-6 lg:py-4">
              <div className="relative inline-block">
                <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-white sm:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <span
                  className="mt-3 block h-[2px] w-14 rounded-full bg-gradient-to-r from-[#FF5A2C] to-[#FF8A3D]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 max-w-[200px] text-[14.5px] leading-snug text-white/75">
                {stat.label}
              </p>
              <p className="mt-2 font-mono-data text-[10px] text-white/40">
                [{stat.flag}]
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
