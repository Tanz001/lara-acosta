import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Loader2, Play } from 'lucide-react';
import { YOUTUBE_VIDEOS } from '../../data/siteData';
import { PlaceholderSlot } from '../ui/PlaceholderSlot';

interface MediaNewsletterSectionProps {
  onOpenVideo: (title: string, duration: string) => void;
}

export const MediaNewsletterSection: React.FC<MediaNewsletterSectionProps> = ({ onOpenVideo }) => {
  const [featured, ...restVideos] = YOUTUBE_VIDEOS;
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('loading');

    // TODO: Connect real newsletter provider (e.g. ConvertKit / Beehiiv / MailerLite)
    window.setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 680);
  };

  return (
    <section id="media" className="relative bg-[#F3ECE1] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              YouTube &amp; newsletter
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]">
              Watch full teardowns for free.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenVideo('YouTube Channel Overview', 'Latest uploads')}
            data-cursor="Watch"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D9CDB8] bg-white px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            <span>Subscribe on YouTube</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Main balanced 2-column layout (zero horizontal scrolling) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
          {/* Left: Featured video + clean 2x2 grid */}
          <div className="space-y-5 lg:col-span-8">
            {/* Featured Hero Video */}
            <button
              type="button"
              onClick={() => onOpenVideo(featured.title, featured.duration)}
              data-cursor="Play"
              className="group relative block w-full overflow-hidden rounded-[28px] border border-[#E4D9C6] bg-[#141417] p-3 text-left shadow-[0_24px_60px_-24px_rgba(42,30,18,0.22)] transition-transform duration-300 hover:-translate-y-1 sm:p-4"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px]">
                <PlaceholderSlot
                  variant="video-dark"
                  label={featured.slotLabel}
                  sublabel={featured.duration}
                  showPlay
                  className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 px-2 pb-2 pt-5 sm:flex-row sm:items-end">
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 font-mono-data text-[10.5px] uppercase tracking-[0.1em]">
                    <span className="text-[#FF8A3D]">Featured teardown</span>
                    <span className="text-white/30" aria-hidden="true">·</span>
                    <span className="text-white/65">{featured.topic}</span>
                    <span className="text-white/30" aria-hidden="true">·</span>
                    <span className="text-white/65 tabular-nums">{featured.duration}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-white sm:text-[26px]">
                    {featured.title}
                  </h3>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF5A2C] px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[#FF6C42]">
                  <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                  <span>Watch now</span>
                </span>
              </div>
            </button>

            {/* Clean 2x2 Grid for remaining 4 teardowns */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {restVideos.map((video, idx) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => onOpenVideo(video.title, video.duration)}
                  data-cursor="Play"
                  className="group flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E4D9C6] bg-white p-3.5 text-left shadow-[0_14px_34px_-20px_rgba(42,30,18,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D9CDB8]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px]">
                      <PlaceholderSlot
                        variant="video-dark"
                        label={video.slotLabel}
                        sublabel={video.duration}
                        showPlay
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-1.5 pt-4">
                      <div className="flex items-center gap-2 font-mono-data text-[10px] uppercase tracking-[0.08em] text-[#5C574F]">
                        <span className="text-[#FF5A2C]">0{idx + 2}</span>
                        <span aria-hidden="true">·</span>
                        <span>{video.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{video.duration}</span>
                      </div>
                      <h3 className="mt-2 font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#111111] transition-colors group-hover:text-[#FF5A2C]">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#E4D9C6]/75 px-1.5 pt-3 text-xs font-semibold text-[#111111]">
                    <span>Watch breakdown</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#FF5A2C] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </div>
                </button>
              ))}
            </div>

            <p className="font-mono-data text-[10.5px] text-[#5C574F]">
              Replace with real YouTube channel links and thumbnails.
            </p>
          </div>

          {/* Right: Sticky White Newsletter Card */}
          <div
            id="newsletter-form"
            className="surface-card-light relative overflow-hidden p-7 sm:p-8 lg:sticky lg:top-24 lg:col-span-4"
          >
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              Weekly newsletter
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#111111]">
              Short stories. Sharp lessons. Weekly.
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C574F]">
              One practical LinkedIn lesson each week. Honest about the work. Unsubscribe whenever you want.
            </p>

            <div className="mt-6 space-y-2.5 border-y border-[#E4D9C6] py-5 text-[13.5px] text-[#2A2A2D]">
              <p className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                <span>Real post breakdowns, zero fluff</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                <span>Story frameworks you can use same day</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-[#FF5A2C]" strokeWidth={2} />
                <span>Early access to trainings &amp; cohorts</span>
              </p>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 rounded-[20px] border border-[#FF5A2C]/30 bg-[#FBF8F3] p-6 text-center"
                role="status"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FF5A2C] text-white">
                  <Check className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <p className="mt-4 font-display text-xl font-bold text-[#111111]">
                  You’re on the list.
                </p>
                <p className="mt-1.5 text-sm text-[#5C574F]">
                  Demo confirmation — connect your email provider in production.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-4 font-mono-data text-[11px] text-[#FF5A2C] underline underline-offset-4"
                >
                  Use another email
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="w-full rounded-full border border-[#D9CDB8] bg-[#FBF8F3] px-5 py-3.5 text-[15px] text-[#111111] placeholder:text-[#5C574F]/65 focus:border-[#FF5A2C] focus:outline-none"
                  aria-invalid={Boolean(error)}
                />
                {error && (
                  <p className="px-2 text-xs font-medium text-[#C83718]" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5A2C] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_28px_-8px_rgba(255,90,44,0.5)] transition-colors hover:bg-[#E4573D] disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Joining...</span>
                    </>
                  ) : (
                    <>
                      <span>Join the Newsletter</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </>
                  )}
                </button>
                <p className="pt-1 text-center font-mono-data text-[10px] text-[#5C574F]">
                  TODO: wire email provider endpoint · No spam ever
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
