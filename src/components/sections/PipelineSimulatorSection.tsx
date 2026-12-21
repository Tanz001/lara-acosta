import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Flame, Minus, Plus } from 'lucide-react';
import {
  PRIMARY_CTA_LABEL,
  PRIMARY_CTA_URL,
  SIMULATOR_GOALS,
  SIMULATOR_NICHES,
} from '../../data/siteData';

const HORIZONS = [
  { id: '90d', label: '90 days', weeks: 13, xLabels: ['W1', 'W4', 'W8', 'W13'] },
  { id: '6m', label: '6 months', weeks: 26, xLabels: ['M1', 'M2', 'M4', 'M6'] },
  { id: '12m', label: '12 months', weeks: 52, xLabels: ['M1', 'M4', 'M8', 'M12'] },
] as const;

type HorizonId = (typeof HORIZONS)[number]['id'];

const NICHE_INSIGHT: Record<string, string> = {
  accounting: 'Low noise',
  logistics: 'Wide open',
  cybersecurity: 'High intent',
  recruitment: 'Fast reach',
  legal: 'High trust',
  manufacturing: 'Rare voices',
};

function getCadenceLabel(posts: number): string {
  if (posts <= 2) return 'Warm-up pace';
  if (posts <= 4) return 'Compounding pace';
  if (posts <= 5) return 'Momentum builder';
  return 'Category owner pace';
}

function buildCurvePath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx.toFixed(1)} ${p0.y.toFixed(1)}, ${cx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }
  return d;
}

export const PipelineSimulatorSection: React.FC = () => {
  const [nicheId, setNicheId] = useState(SIMULATOR_NICHES[0].id);
  const [goalId, setGoalId] = useState(SIMULATOR_GOALS[0].id);
  const [horizonId, setHorizonId] = useState<HorizonId>('12m');
  const [postsPerWeek, setPostsPerWeek] = useState(4);

  const data = useMemo(() => {
    const niche = SIMULATOR_NICHES.find((n) => n.id === nicheId) ?? SIMULATOR_NICHES[0];
    const goal = SIMULATOR_GOALS.find((g) => g.id === goalId) ?? SIMULATOR_GOALS[0];
    const horizon = HORIZONS.find((h) => h.id === horizonId) ?? HORIZONS[2];

    const steps = 8;
    const baseWeekly = postsPerWeek * 4600 * niche.mult;
    // Compounding multiplier grows non-linearly with consistency & duration
    const growthRate = 0.045 + postsPerWeek * 0.022;

    let cumulative = 0;
    const curveValues: number[] = [];
    const sporadicValues: number[] = [];
    const weeksPerStep = horizon.weeks / steps;

    for (let i = 0; i <= steps; i++) {
      const progress = i / steps;
      const weeklyRate = baseWeekly * Math.pow(1 + growthRate, progress * (horizon.weeks / 10));
      cumulative += i === 0 ? weeklyRate * 0.5 : weeklyRate * weeksPerStep;
      curveValues.push(Math.round(cumulative));
      sporadicValues.push(Math.round(baseWeekly * 0.38 * (i + 0.5) * weeksPerStep));
    }

    const totalImpressions = curveValues[curveValues.length - 1];
    const profileViews = Math.round(totalImpressions * 0.0145 * goal.profileMult);
    const conversations = Math.round(profileViews * niche.convRate);
    const calls = Math.max(1, Math.round(conversations * goal.callRatio));

    // Chart SVG coordinate projection (560 x 190 viewBox)
    const width = 560;
    const height = 190;
    const padX = 16;
    const padTop = 18;
    const padBottom = 18;
    const usableW = width - padX * 2;
    const usableH = height - padTop - padBottom;
    const maxVal = Math.max(totalImpressions, 1000);

    const compoundPts = curveValues.map((val, idx) => ({
      x: padX + (idx / steps) * usableW,
      y: padTop + usableH - (val / maxVal) * usableH,
    }));

    const sporadicPts = sporadicValues.map((val, idx) => ({
      x: padX + (idx / steps) * usableW,
      y: padTop + usableH - (val / maxVal) * usableH,
    }));

    const linePath = buildCurvePath(compoundPts);
    const areaPath = `${linePath} L ${compoundPts[compoundPts.length - 1].x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${compoundPts[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;
    const sporadicPath = buildCurvePath(sporadicPts);

    const totalPosts = postsPerWeek * horizon.weeks;
    const hitsMillion = totalImpressions >= 1000000;
    const liftRatio = Math.max(1.5, Math.round((totalImpressions / Math.max(1, sporadicValues[sporadicValues.length - 1])) * 10) / 10);

    return {
      horizon,
      niche,
      totalImpressions,
      profileViews,
      conversations,
      calls,
      totalPosts,
      hitsMillion,
      liftRatio,
      linePath,
      areaPath,
      sporadicPath,
      endPoint: compoundPts[compoundPts.length - 1],
      midPoint: compoundPts[Math.floor(steps / 2)],
    };
  }, [nicheId, goalId, horizonId, postsPerWeek]);

  const formatCompact = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
    if (n >= 1000) return `${Math.round(n / 1000)}K`;
    return n.toLocaleString();
  };

  return (
    <section className="relative bg-[#F3ECE1] py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#FF5A2C]">
              Post-to-pipeline simulator
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.2vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#111111]">
              See how consistency compounds.
            </h2>
          </div>

          {/* Time Horizon Segmented Toggle */}
          <div
            className="inline-flex rounded-full border border-[#D9CDB8] bg-white/75 p-1 backdrop-blur-sm"
            role="tablist"
            aria-label="Time horizon"
          >
            {HORIZONS.map((h) => {
              const active = h.id === horizonId;
              return (
                <button
                  key={h.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setHorizonId(h.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#5C574F] hover:text-[#111111]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sim-horizon-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#111111]"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{h.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-tone Architectural Split Stage */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[32px] border border-[#E4D9C6] bg-white shadow-[0_32px_90px_-28px_rgba(42,30,18,0.2)] lg:grid-cols-12">
          {/* Left: Clean Light Control Studio */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-9 lg:col-span-5">
            {/* 1. Niche grid */}
            <div>
              <div className="flex items-center justify-between">
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
                  01 · Your niche
                </p>
                <span className="font-mono-data text-[10.5px] text-[#FF5A2C]">
                  {NICHE_INSIGHT[nicheId]}
                </span>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                {SIMULATOR_NICHES.map((niche) => {
                  const active = niche.id === nicheId;
                  return (
                    <button
                      key={niche.id}
                      type="button"
                      onClick={() => setNicheId(niche.id)}
                      className={`flex items-center justify-between rounded-2xl border px-3.5 py-3 text-left text-[13px] font-semibold transition-all ${
                        active
                          ? 'border-[#111111] bg-[#111111] text-white shadow-[0_8px_20px_-10px_rgba(17,17,17,0.45)]'
                          : 'border-[#E4D9C6] bg-[#FBF8F3] text-[#2A2A2D] hover:border-[#D9CDB8] hover:bg-[#F3ECE1]'
                      }`}
                    >
                      <span className="truncate">{niche.label}</span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          active ? 'bg-[#FF5A2C]' : 'bg-[#D9CDB8]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Primary Goal */}
            <div>
              <p className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]">
                02 · Primary goal
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1 rounded-2xl bg-[#F3ECE1] p-1">
                {SIMULATOR_GOALS.map((goal) => {
                  const active = goal.id === goalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => setGoalId(goal.id)}
                      className={`relative rounded-xl py-2.5 text-xs font-semibold transition-colors ${
                        active ? 'text-[#111111]' : 'text-[#5C574F] hover:text-[#111111]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="sim-goal-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-white shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{goal.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Cadence Stepper + Slider */}
            <div className="rounded-[24px] border border-[#E4D9C6] bg-[#FBF8F3] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <label
                    htmlFor="posts-slider"
                    className="font-mono-data text-[10.5px] uppercase tracking-[0.14em] text-[#5C574F]"
                  >
                    03 · Weekly cadence
                  </label>
                  <p className="mt-1 font-display text-lg font-bold text-[#111111]">
                    {getCadenceLabel(postsPerWeek)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPostsPerWeek((v) => Math.max(1, v - 1))}
                    aria-label="Decrease posts per week"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                  <span className="min-w-[3ch] text-center font-display text-2xl font-extrabold text-[#FF5A2C] tabular-nums">
                    {postsPerWeek}×
                  </span>
                  <button
                    type="button"
                    onClick={() => setPostsPerWeek((v) => Math.min(7, v + 1))}
                    aria-label="Increase posts per week"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D9CDB8] bg-white text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>
              </div>

              <input
                id="posts-slider"
                type="range"
                min={1}
                max={7}
                step={1}
                value={postsPerWeek}
                onChange={(e) => setPostsPerWeek(Number(e.target.value))}
                className="ember-slider mt-5 w-full"
              />

              <div className="mt-2.5 flex items-center justify-between font-mono-data text-[10.5px] text-[#5C574F]">
                <span>1 post / wk</span>
                <span className="font-medium text-[#111111]">
                  {data.totalPosts} posts over {data.horizon.label}
                </span>
                <span>7 / wk</span>
              </div>
            </div>
          </div>

          {/* Right: Dramatic Dark Compounding Analytics Stage */}
          <div
            data-stage="dark"
            className="relative flex flex-col justify-between overflow-hidden bg-[#0E0E11] p-6 text-white sm:p-9 lg:col-span-7"
          >
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className={`pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl transition-opacity duration-500 ${
                data.hitsMillion ? 'opacity-100' : 'opacity-45'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,90,44,0.34) 0%, rgba(255,138,61,0.08) 52%, transparent 74%)',
              }}
              aria-hidden="true"
            />

            {/* Top hero metric */}
            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono-data text-[10.5px] uppercase tracking-[0.16em] text-white/55">
                  Illustrative {data.horizon.label} reach · {data.niche.label}
                </p>
                <div className="mt-2 flex items-baseline gap-3">
                  <motion.p
                    key={data.totalImpressions}
                    initial={{ opacity: 0.45, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-[clamp(2.8rem,5.5vw,4.4rem)] font-extrabold leading-none tracking-[-0.04em] text-ember-gradient tabular-nums"
                  >
                    {formatCompact(data.totalImpressions)}
                  </motion.p>
                  <span className="font-mono-data text-xs text-white/60">impressions</span>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A2C]/45 bg-[#FF5A2C]/15 px-3 py-1 font-mono-data text-[10.5px] font-semibold text-[#FF8A3D]">
                  <Flame className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {data.liftRatio}× vs sporadic posting
                </span>
                {data.hitsMillion && (
                  <span className="font-mono-data text-[10px] uppercase tracking-[0.1em] text-white/75">
                    Passes 1M guarantee mark
                  </span>
                )}
              </div>
            </div>

            {/* Compound Curve SVG Chart */}
            <div className="relative z-10 mt-6 rounded-[24px] border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono-data text-[10px] text-white/55">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-white/85">
                    <span className="h-2 w-2 rounded-full bg-[#FF5A2C]" aria-hidden="true" />
                    Consistent cadence
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-[2px] w-3 border-t border-dashed border-white/45" aria-hidden="true" />
                    Occasional posting
                  </span>
                </div>
                <span className="tabular-nums">
                  {data.totalImpressions.toLocaleString()} cumulative
                </span>
              </div>

              <svg
                viewBox="0 0 560 190"
                className="h-44 w-full overflow-visible sm:h-48"
                aria-label="Compounding impressions curve compared with occasional posting"
              >
                <defs>
                  <linearGradient id="compAreaGrad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#FF5A2C" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#FF5A2C" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="compStrokeGrad" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#FF8A3D" />
                    <stop offset="100%" stopColor="#FF5A2C" />
                  </linearGradient>
                </defs>

                {/* Horizontal subtle grid lines */}
                {[36, 78, 120, 162].map((y) => (
                  <line
                    key={y}
                    x1="16"
                    x2="544"
                    y1={y}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth="1"
                  />
                ))}

                {/* Sporadic dashed curve */}
                <motion.path
                  initial={false}
                  animate={{ d: data.sporadicPath }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  fill="none"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                  strokeDasharray="5 6"
                  strokeLinecap="round"
                />

                {/* Compound gradient fill */}
                <motion.path
                  initial={false}
                  animate={{ d: data.areaPath }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  fill="url(#compAreaGrad)"
                />

                {/* Compound main glowing stroke */}
                <motion.path
                  initial={false}
                  animate={{ d: data.linePath }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  fill="none"
                  stroke="url(#compStrokeGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Mid & end milestone dots */}
                <motion.circle
                  initial={false}
                  animate={{ cx: data.midPoint.x, cy: data.midPoint.y }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  r="4"
                  fill="#0E0E11"
                  stroke="#FF8A3D"
                  strokeWidth="2.5"
                />
                <motion.circle
                  initial={false}
                  animate={{ cx: data.endPoint.x, cy: data.endPoint.y }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  r="10"
                  fill="rgba(255,90,44,0.28)"
                />
                <motion.circle
                  initial={false}
                  animate={{ cx: data.endPoint.x, cy: data.endPoint.y }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  r="5"
                  fill="#FF5A2C"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </svg>

              {/* X-axis horizon ticks */}
              <div className="mt-1 flex justify-between px-2 font-mono-data text-[10px] text-white/45">
                {data.horizon.xLabels.map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
            </div>

            {/* Connected 4-stage Funnel Readout */}
            <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Impressions', value: formatCompact(data.totalImpressions), accent: false },
                { label: 'Profile views', value: data.profileViews.toLocaleString(), accent: false },
                { label: 'Warm DMs', value: data.conversations.toLocaleString(), accent: false },
                { label: 'Booked calls', value: data.calls.toLocaleString(), accent: true },
              ].map((stage, i) => (
                <div
                  key={stage.label}
                  className={`relative rounded-2xl border p-3.5 ${
                    stage.accent
                      ? 'border-[#FF5A2C]/50 bg-[#FF5A2C]/14'
                      : 'border-white/10 bg-white/[0.04]'
                  }`}
                >
                  <p className="font-mono-data text-[10px] uppercase tracking-[0.08em] text-white/55">
                    {stage.label}
                  </p>
                  <p
                    className={`mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] tabular-nums ${
                      stage.accent ? 'text-[#FF8A3D]' : 'text-white'
                    }`}
                  >
                    {stage.value}
                  </p>
                  {i < 3 && (
                    <ArrowRight
                      className="pointer-events-none absolute -right-2.5 top-1/2 z-20 hidden h-4 w-4 -translate-y-1/2 text-white/35 sm:block"
                      strokeWidth={1.75}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Honesty Disclaimer */}
            <p className="relative z-10 mt-5 font-mono-data text-[10.5px] text-white/45">
              Illustrative model only. Not a guarantee of specific pipeline or call volume.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-9 flex flex-col items-center justify-center gap-2 text-center">
          <a
            href={PRIMARY_CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Watch"
            className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5A2C]"
          >
            <span>See exactly how it works in the free training</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </a>
          <p className="font-mono-data text-[10.5px] text-[#5C574F]">
            Destination: {PRIMARY_CTA_LABEL}
          </p>
        </div>
      </div>
    </section>
  );
};
