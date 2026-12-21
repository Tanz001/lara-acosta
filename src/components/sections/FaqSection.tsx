import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS, PRIMARY_CTA_URL } from '../../data/siteData';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section id="faq" className="relative bg-[#FBF8F3] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left sticky column */}
        <div className="lg:sticky lg:top-28 lg:col-span-4">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
            Questions, answered.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5C574F]">
            Honest, direct answers before you spend a minute watching.
          </p>

          <div className="mt-8 flex items-center gap-3.5 rounded-[22px] border border-[#E4D9C6] bg-white p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5A2C] to-[#E4573D] font-display text-sm font-bold text-white">
              LA
            </div>
            <div>
              <p className="text-sm font-semibold text-[#111111]">Still unsure?</p>
              <a
                href={PRIMARY_CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A2C] hover:underline"
              >
                <span>Watch the training</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>

        {/* Right accordion */}
        <div className="space-y-3 lg:col-span-8">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-[24px] border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#D9CDB8] bg-[#F3ECE1]'
                    : 'border-[#E4D9C6] bg-white hover:border-[#D9CDB8]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-bold leading-snug text-[#111111] sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[#FF5A2C] bg-[#FF5A2C] text-white'
                        : 'border-[#D9CDB8] bg-[#FBF8F3] text-[#111111]'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" strokeWidth={2} /> : <Plus className="h-4 w-4" strokeWidth={2} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 pr-12 text-[15px] leading-relaxed text-[#2A2A2D]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
