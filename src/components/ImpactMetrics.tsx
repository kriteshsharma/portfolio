import { Activity, CheckCircle2, Layers, Server, ShieldCheck, TrendingUp } from 'lucide-react';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ImpactMetrics() {
  return (
    <section
      id="impact"
      className="relative flex min-h-full flex-col justify-center overflow-hidden pt-14 pb-6"
    >
      {/* Subtle atmospheric emerald/cyan top glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.09),transparent_55%)]" />

      <div className="relative flex w-full flex-col justify-center px-6 sm:px-10 lg:px-12 lg:pr-20 xl:px-16 xl:pr-24">
        {/* Header Row: Left Title + Right Status Pills */}
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 lg:mb-7 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-300">
                <Activity className="h-3.5 w-3.5 text-[#34D399]" />
                Production Telemetry &amp; Impact
              </div>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
                Measurable reliability outcomes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-panel/90 px-3.5 py-2 text-slate-300">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[#34D399]" />
                <span className="text-slate-400">Scope:</span>
                <span className="font-medium text-white">AWS · Azure · K8s</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-panel/90 px-3.5 py-2 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#34D399]" />
                <span className="text-slate-400">Status:</span>
                <span className="font-medium text-emerald-300">Validated</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Rich Telemetry Metric Cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {/* Card 1: SERVERLESS */}
          <Reveal delayMs={60} className="h-full">
            <SpotlightCard className="infra-surface infra-surface-hover group flex h-full min-h-[390px] flex-col justify-between rounded-2xl p-6 lg:p-8">
              <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/70 to-transparent" />
              <span className="pointer-events-none absolute -top-12 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full bg-[#34D399]/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-slate-400">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    SERVERLESS
                  </span>
                  <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    ACTIVE
                  </span>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-2">
                  <p className="font-display text-4xl font-bold tracking-tight tabular-nums text-white">723+</p>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    100% migrated
                  </span>
                </div>

                {/* Progress Bar Visual */}
                <div className="mt-5">
                  <div className="mb-1.5 flex items-center justify-end font-mono text-[11px] text-slate-400">
                    723 of 723 modernised
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-canvas">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-500/40 via-[#34D399] to-teal-300 shadow-[0_0_12px_rgba(74,222,128,0.6)]" />
                  </div>
                </div>

                <h3 className="mt-6 font-display text-base font-semibold text-emerald-300">
                  AWS Lambdas Modernized
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Upgraded serverless fleet to Python 3.11 runtime for lifecycle compliance &amp;
                  maintainability.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  AWS Lambda
                </span>
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Python 3.11
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 2: COMPLIANCE */}
          <Reveal delayMs={130} className="h-full">
            <SpotlightCard
              spotlightColor="rgba(45, 212, 191, 0.14)"
              className="infra-surface infra-surface-hover group flex h-full min-h-[390px] flex-col justify-between rounded-2xl p-6 lg:p-8"
            >
              <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/70 to-transparent" />
              <span className="pointer-events-none absolute -top-12 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full bg-teal-400/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-300" />
                    COMPLIANCE
                  </span>
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                </div>

                {/* Metric + Upward Trend Sparkline */}
                <div className="mt-6 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-4xl font-bold tracking-tight tabular-nums text-white">+25%</p>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      ↑ 25% Increase
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 110 58"
                    className="h-14 w-28 shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M6 48 Q22 36 36 42 T66 30 T98 12 L98 54 L6 54 Z"
                      fill="url(#sparkFill)"
                    />
                    <path
                      d="M6 48 Q22 36 36 42 T66 30 T98 12"
                      stroke="#34D399"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <circle cx="98" cy="12" r="4" fill="#34D399" />
                    <circle cx="98" cy="12" r="7.5" fill="#34D399" fillOpacity="0.22" />
                  </svg>
                </div>

                <h3 className="mt-6 font-display text-base font-semibold text-emerald-300">
                  AWS Security Hub Score
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Hardened cloud infrastructure &amp; compliance controls aligned with NIST
                  standards.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  NIST Aligned
                </span>
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Security Hub
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 3: INFRASTRUCTURE */}
          <Reveal delayMs={200} className="h-full">
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.14)"
              className="infra-surface infra-surface-hover group flex h-full min-h-[390px] flex-col justify-between rounded-2xl p-6 lg:p-8"
            >
              <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent" />
              <span className="pointer-events-none absolute -top-12 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full bg-sky-400/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-slate-400">
                    <Server className="h-3.5 w-3.5 text-sky-400" />
                    INFRASTRUCTURE
                  </span>
                  <span className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    STABLE
                  </span>
                </div>

                <p className="mt-6 font-display text-4xl font-bold tracking-tight tabular-nums text-white">
                  AL16 <span className="text-[#34D399]">→</span> 23
                </p>

                {/* Migration Track Visual */}
                <div className="mt-5">
                  <div className="relative flex items-center justify-between">
                    <div className="absolute inset-x-1 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-emerald-500/70 via-[#34D399] to-sky-400/70" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-canvas" />
                    <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-[#34D399] bg-emerald-500/20 shadow-[0_0_12px_rgba(74,222,128,0.55)]">
                      <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                    </span>
                    <span className="relative h-2.5 w-2.5 rounded-full bg-sky-400 ring-4 ring-canvas" />
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                    <span>AL2016</span>
                    <span className="text-slate-300">AL2023</span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-base font-semibold text-emerald-300">
                  Production Linux Migration
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Migrated production server fleet from Amazon Linux 2016 to Amazon Linux 2023.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Amazon Linux 2023
                </span>
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  EC2 Fleet
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Card 4: RELIABILITY */}
          <Reveal delayMs={270} className="h-full">
            <SpotlightCard className="infra-surface infra-surface-hover group flex h-full min-h-[390px] flex-col justify-between rounded-2xl p-6 lg:p-8">
              <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#34D399]/70 to-transparent" />
              <span className="pointer-events-none absolute -top-12 left-1/2 h-24 w-44 -translate-x-1/2 rounded-full bg-[#34D399]/10 blur-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider text-slate-400">
                    <Activity className="h-3.5 w-3.5 text-[#34D399]" />
                    RELIABILITY
                  </span>
                  <Activity className="h-4 w-4 text-emerald-400/80" />
                </div>

                {/* 24/7 + Heartbeat Wave + 99.99% Uptime Ring */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-4xl font-bold tracking-tight tabular-nums text-white">24/7</p>
                    <svg
                      viewBox="0 0 96 24"
                      className="mt-2 h-6 w-24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 13h18l5-8 6 16 6-12 5 4h16l5-9 6 14 5-5h20"
                        stroke="#34D399"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Uptime Ring */}
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90" aria-hidden="true">
                      <circle
                        cx="36"
                        cy="36"
                        r="30"
                        fill="none"
                        stroke="#1f2735"
                        strokeWidth="5.5"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r="30"
                        fill="none"
                        stroke="#34D399"
                        strokeWidth="5.5"
                        strokeLinecap="round"
                        strokeDasharray="188.5"
                        strokeDashoffset="8"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
                      <span className="font-mono text-[11px] font-bold text-white">99.99%</span>
                      <span className="mt-0.5 font-mono text-[8px] tracking-wider text-emerald-300">
                        UPTIME
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-base font-semibold text-emerald-300">
                  Multi-Cloud Observability
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  Azure &amp; AWS telemetry pipelines across Coralogix, Grafana, Datadog &amp;
                  PagerDuty.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Coralogix · Grafana
                </span>
                <span className="rounded-full border border-border bg-canvas/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  Datadog · PagerDuty
                </span>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Bottom Telemetry Summary Strip */}
        <Reveal delayMs={320}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-500">
            <span>Showing 4 production impact metrics</span>
            <span aria-hidden="true">·</span>
            <span>AWS &amp; Azure Cloud Ops</span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-400/80">Verified production outcomes</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
