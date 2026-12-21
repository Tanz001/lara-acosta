import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, TrendingUp, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PRIMARY_CTA_LABEL, PRIMARY_CTA_URL, SYSTEM_STEPS } from '../../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const BUYER_CHIPS = ['Founders', 'Managing Partners', 'Directors', 'VP Sales', 'COOs', 'Buyers'];

export const KnownSystemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=2400',
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const next = Math.min(SYSTEM_STEPS.length - 1, Math.floor(self.progress * SYSTEM_STEPS.length));
          setActiveStep(next);
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="system"
      ref={sectionRef}
      data-stage="dark"
      className="relative overflow-hidden bg-[#0B0B0C] py-20 text-white lg:flex lg:min-h-screen lg:items-center lg:py-16"
    >
      <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left column: Title + vertical 4-step indicator */}
        <div className="lg:col-span-5">
          <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF8A3D]">
            The Known Club system
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            How The Known Club gets you known.
          </h2>

          <div className="relative mt-10 space-y-2 pl-6">
            {/* Vertical track & active ember line */}
            <span
              className="pointer-events-none absolute bottom-4 left-[7px] top-4 w-[1.5px] bg-white/12"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute left-[7px] top-4 w-[1.5px] origin-top bg-[#FF5A2C] transition-transform duration-500 ease-out"
              style={{
                height: 'calc(100% - 2rem)',
                transform: `scaleY(${(activeStep + 1) / SYSTEM_STEPS.length})`,
              }}
              aria-hidden="true"
            />

            {SYSTEM_STEPS.map((step, i) => {
              const isActive = i === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={`relative block w-full rounded-2xl p-4 text-left transition-colors ${
                    isActive ? 'bg-white/[0.06]' : 'opacity-60 hover:opacity-90'
                  }`}
                >
                  <span
                    className={`absolute -left-[22px] top-6 h-3 w-3 rounded-full border transition-colors ${
                      isActive
                        ? 'border-[#FF5A2C] bg-[#FF5A2C] shadow-[0_0_0_4px_rgba(255,90,44,0.2)]'
                        : 'border-white/30 bg-[#0B0B0C]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-data text-xs text-[#FF8A3D]">{step.num}</span>
                    <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-[14px] leading-relaxed text-white/70">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <a
            href={PRIMARY_CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF8A3D] transition-colors hover:text-white"
          >
            <span>{PRIMARY_CTA_LABEL}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </div>

        {/* Right column: Animated LinkedIn UI Stage */}
        <div className="lg:col-span-7">
          <div className="relative min-h-[400px] overflow-hidden rounded-[32px] border border-white/12 bg-[#141417] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.65)] sm:min-h-[440px] sm:p-10">
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#FF5A2C]/15 blur-3xl"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              {activeStep === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-full flex-col justify-center"
                >
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF8A3D]">
                    Step 01 · Positioning profile
                  </p>
                  <div className="mt-5 rounded-[24px] border border-white/10 bg-[#1B1B20] p-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5A2C] to-[#FF8A3D] font-display text-lg font-bold text-white">
                        YN
                      </div>
                      <div>
                        <p className="font-display text-xl font-bold text-white">Your Name</p>
                        <p className="text-xs text-white/55">Founder · Replace with your niche</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="rounded-xl border border-white/8 bg-black/30 p-3.5">
                        <p className="font-mono-data text-[10px] uppercase tracking-[0.1em] text-white/40">
                          Before (identity)
                        </p>
                        <p className="mt-1 text-sm text-white/45 line-through">
                          Passionate founder | Thought leader | Helping businesses grow
                        </p>
                      </div>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.18, duration: 0.4 }}
                        className="rounded-xl border border-[#FF5A2C]/45 bg-[#FF5A2C]/10 p-3.5"
                      >
                        <p className="font-mono-data text-[10px] uppercase tracking-[0.1em] text-[#FF8A3D]">
                          After (specific outcome)
                        </p>
                        <p className="mt-1 text-sm font-medium text-white">
                          Helping B2B operations teams cut avoidable downtime without adding headcount.
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-full flex-col justify-center"
                >
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF8A3D]">
                    Step 02 · Voice capture draft
                  </p>
                  <div className="mt-5 rounded-[24px] border border-white/10 bg-[#1B1B20] p-6">
                    <div className="space-y-2.5 text-[15px] leading-relaxed text-white/90">
                      {[
                        'Last Tuesday a prospect asked why we turned down a £40k job.',
                        'Here is the honest answer I gave them on the call.',
                        'Short-term revenue is expensive when it breaks your standards.',
                      ].map((line, i) => (
                        <motion.p
                          key={line}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.12 * i, duration: 0.35 }}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <div className="mb-1.5 flex justify-between font-mono-data text-[11px]">
                          <span className="text-white/80">Sounds like you</span>
                          <span className="text-[#FF8A3D]">High</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ scaleX: 0.1 }}
                            animate={{ scaleX: 0.94 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-[#FF5A2C] to-[#FF8A3D]"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1.5 flex justify-between font-mono-data text-[11px]">
                          <span className="text-white/60">AI-sounding</span>
                          <span className="text-white/50">Low</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ scaleX: 0.8 }}
                            animate={{ scaleX: 0.08 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full origin-left rounded-full bg-white/35"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-full flex-col justify-center"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF8A3D]">
                      Step 03 · Buyer reach graph
                    </p>
                    <TrendingUp className="h-4 w-4 text-[#FF8A3D]" strokeWidth={1.75} />
                  </div>
                  <div className="mt-5 rounded-[24px] border border-white/10 bg-[#1B1B20] p-6">
                    <svg viewBox="0 0 420 150" className="h-40 w-full" aria-label="Climbing impressions curve">
                      <defs>
                        <linearGradient id="stageGraph" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#FF5A2C" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#FF5A2C" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <motion.path
                        d="M 10 132 Q 110 118, 180 86 T 320 42 T 410 16 L 410 142 L 10 142 Z"
                        fill="url(#stageGraph)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      />
                      <motion.path
                        d="M 10 132 Q 110 118, 180 86 T 320 42 T 410 16"
                        fill="none"
                        stroke="#FF5A2C"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {BUYER_CHIPS.map((chip, i) => (
                        <motion.span
                          key={chip}
                          initial={{ opacity: 0.3, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.1 * i, duration: 0.3 }}
                          className="rounded-full border border-[#FF5A2C]/40 bg-[#FF5A2C]/12 px-3 py-1 font-mono-data text-[11px] text-white"
                        >
                          {chip}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex h-full flex-col justify-center"
                >
                  <p className="font-mono-data text-[11px] uppercase tracking-[0.14em] text-[#FF8A3D]">
                    Step 04 · Inbound conversations
                  </p>
                  <div className="mt-5 space-y-3">
                    {[
                      { from: 'Replace: Buyer Name', msg: '“Saw your post about Q4 margins — are you taking new clients?”', tag: 'New DM' },
                      { from: 'Replace: Director Name', msg: '“Sent that Tuesday post to our COO. Would love a quick chat.”', tag: 'Warm intro' },
                      { from: 'Replace: Podcast Host', msg: '“Your take on boring B2B niches stood out. Want to come on the show?”', tag: 'Speaking invite' },
                    ].map((dm, i) => (
                      <motion.div
                        key={dm.tag}
                        initial={{ opacity: 0, x: 24, scale: 0.96 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ delay: 0.14 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-start justify-between gap-4 rounded-[20px] border border-white/12 bg-[#1B1B20] p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF5A2C]/20 text-[#FF8A3D]">
                            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-white">{dm.from}</p>
                            <p className="mt-1 text-[13.5px] text-white/75">{dm.msg}</p>
                          </div>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono-data text-[10px] text-[#FF8A3D]">
                          <CheckCircle2 className="h-3 w-3" strokeWidth={2} />
                          {dm.tag}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
