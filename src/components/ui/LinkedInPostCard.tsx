import React, { useEffect, useState } from 'react';
import { ThumbsUp, MessageSquare, Repeat2, Send, BarChart3 } from 'lucide-react';
import type { LinkedInPostSample } from '../../data/siteData';

interface LinkedInPostCardProps {
  post: LinkedInPostSample;
  theme?: 'light' | 'dark';
  liveTick?: boolean;
  compact?: boolean;
  className?: string;
}

export const LinkedInPostCard: React.FC<LinkedInPostCardProps> = ({
  post,
  theme = 'light',
  liveTick = true,
  compact = false,
  className = '',
}) => {
  const [impressions, setImpressions] = useState(post.impressions);

  useEffect(() => {
    if (!liveTick) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => {
      setImpressions((prev) => prev + Math.floor(Math.random() * 19 + 4));
    }, 3200 + Math.random() * 2400);
    return () => window.clearInterval(interval);
  }, [liveTick]);

  const isDark = theme === 'dark';

  return (
    <article
      className={`rounded-[22px] border transition-shadow duration-300 ${
        isDark
          ? 'bg-[#141417]/92 border-white/10 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)]'
          : 'bg-white border-[#E4D9C6] text-[#111111] shadow-[0_18px_48px_-18px_rgba(42,30,18,0.14)]'
      } ${compact ? 'p-4' : 'p-5'} ${className}`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold ${
              post.isPlaceholder
                ? isDark
                  ? 'bg-white/10 text-white/80 border border-dashed border-white/25'
                  : 'bg-[#F3ECE1] text-[#5C574F] border border-dashed border-[#D9CDB8]'
                : 'bg-gradient-to-br from-[#FF5A2C] to-[#E4573D] text-white'
            }`}
            aria-hidden="true"
          >
            {post.avatarLabel}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm font-semibold leading-tight">
              <span className="truncate">{post.author}</span>
              <span
                className={`shrink-0 text-[11px] font-normal ${
                  isDark ? 'text-white/50' : 'text-[#5C574F]'
                }`}
              >
                • 1st
              </span>
            </div>
            <p
              className={`truncate text-[11px] leading-snug ${
                isDark ? 'text-white/60' : 'text-[#5C574F]'
              }`}
            >
              {post.headline}
            </p>
            <p
              className={`text-[10px] ${
                isDark ? 'text-white/40' : 'text-[#5C574F]/80'
              }`}
            >
              {post.timeAgo} · Edited
            </p>
          </div>
        </div>

        {/* LinkedIn mark strictly in LinkedIn blue inside mockup */}
        <span
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#0A66C2] text-[10px] font-bold leading-none text-white"
          aria-label="LinkedIn"
        >
          in
        </span>
      </div>

      {/* Post body */}
      <div
        className={`mt-3 space-y-1.5 ${
          compact ? 'text-[12.5px] leading-[1.45]' : 'text-[13.5px] leading-[1.5]'
        } ${isDark ? 'text-white/90' : 'text-[#2A2A2D]'}`}
      >
        {post.body.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>

      {/* Reaction bar */}
      <div
        className={`mt-3.5 flex items-center justify-between border-b pb-2.5 text-[11px] ${
          isDark
            ? 'border-white/10 text-white/55'
            : 'border-[#E4D9C6]/80 text-[#5C574F]'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="inline-flex -space-x-1" aria-hidden="true">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#0A66C2] text-[8px] text-white ring-1 ring-white/80">
              <ThumbsUp className="h-2.5 w-2.5" strokeWidth={2.2} />
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#FF5A2C] text-[8px] text-white ring-1 ring-white/80">
              ♥
            </span>
          </span>
          <span className="font-mono-data">{post.likes.toLocaleString()}</span>
        </div>
        <span className="font-mono-data">
          {post.comments} comments · {post.reposts} reposts
        </span>
      </div>

      {/* Actions + live impressions */}
      <div
        className={`mt-2.5 flex items-center justify-between text-[11px] font-medium ${
          isDark ? 'text-white/60' : 'text-[#5C574F]'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.5} />
            {!compact && <span>Like</span>}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" strokeWidth={1.5} />
            {!compact && <span>Comment</span>}
          </span>
          <span className="inline-flex items-center gap-1">
            <Repeat2 className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          <span className="inline-flex items-center gap-1">
            <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-1 font-mono-data text-[10.5px] font-semibold ${
            isDark ? 'text-[#FF8A3D]' : 'text-[#0A66C2]'
          }`}
        >
          <BarChart3 className="h-3 w-3" strokeWidth={1.75} />
          <span>{impressions.toLocaleString()}</span>
        </div>
      </div>
    </article>
  );
};
