import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  vx: number;
  vy: number;
  color: string;
}

interface OrbitalStreak {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  color: string;
}

const TELEMETRY_EVENTS = [
  { tag: 'ok', msg: '08:14:02Z · ap-south-1 · prod-ingress · cluster healthy · p99 14ms · 0 err' },
  { tag: 'sync', msg: '08:14:05Z · coralogix · azure + aws telemetry pipelines streaming · 2.4k/s' },
  { tag: 'ok', msg: '08:14:09Z · al2023-fleet · kernel 6.1 & nist compliance hardening verified' },
  { tag: 'ok', msg: '08:14:12Z · lambda-fleet · 723+ serverless functions healthy on python 3.11' },
  { tag: 'ok', msg: '08:14:16Z · pagerduty · 0 active p1 incidents · rolling 30d slo 99.99%' },
  { tag: 'sync', msg: '08:14:19Z · terraform · remote state locked · 0 infrastructure drift found' },
  { tag: 'ok', msg: '08:14:23Z · grafana · multi-cloud slo & latency dashboards live · 18 panels' },
  { tag: 'ok', msg: '08:14:26Z · nginx-edge · tls 1.3 lets-encrypt certificates valid · 84d left' },
  { tag: 'sync', msg: '08:14:30Z · rundeck · automated postgres backup & restore runbook passed' },
  { tag: 'ok', msg: '08:14:34Z · datadog · host cpu 28% · mem 54% · disk i/o nominal across azs' },
  { tag: 'ok', msg: '08:14:38Z · finwise-k8s · local floci cluster pods ready 3/3 · oauth active' },
  { tag: 'sync', msg: '08:14:41Z · security-hub · +25% aws compliance posture aligned with nist' },
];

export function LiveSreBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Subtle 60fps deep-space micro-starfield + occasional orbital telemetry streaks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;

    const stars: Star[] = Array.from({ length: 55 }, (_, i) => {
      const tint = i % 7 === 0 ? '#34D399' : i % 5 === 0 ? '#38BDF8' : '#E2E8F0';
      return {
        x: Math.random(),
        y: Math.random() * 0.72, // Keep stars in deep space above the lower-right horizon
        r: 0.6 + Math.random() * 1.15,
        baseAlpha: 0.18 + Math.random() * 0.45,
        twinkleSpeed: 0.5 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.000018,
        vy: -0.000008 - Math.random() * 0.000012,
        color: tint,
      };
    });

    const streaks: OrbitalStreak[] = [];
    let lastStreakTime = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle drifting micro-stars (weighted softly toward the right sky)
      stars.forEach((s) => {
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = 1;
          if (s.x > 1) s.x = 0;
          if (s.y < 0) s.y = 0.72;
        }

        const px = s.x * width;
        const py = s.y * height;
        // Fade stars gently toward the left behind text
        const leftFade = Math.min(1, Math.max(0.15, (s.x - 0.15) / 0.5));
        const twinkle = prefersReduced
          ? s.baseAlpha
          : s.baseAlpha * (0.65 + 0.35 * Math.sin(t * s.twinkleSpeed + s.phase));

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = twinkle * leftFade;
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 2. Occasional delicate orbital satellite light streak across the upper-right sky
      if (!prefersReduced && timeMs - lastStreakTime > 4800 && streaks.length < 2) {
        lastStreakTime = timeMs;
        streaks.push({
          x: width * (0.48 + Math.random() * 0.25),
          y: height * (0.08 + Math.random() * 0.22),
          vx: 2.2 + Math.random() * 1.4,
          vy: 0.55 + Math.random() * 0.4,
          length: 55 + Math.random() * 45,
          alpha: 0.75,
          color: Math.random() > 0.4 ? '#38BDF8' : '#34D399',
        });
      }

      for (let i = streaks.length - 1; i >= 0; i--) {
        const st = streaks[i];
        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= 0.008;

        if (st.alpha <= 0 || st.x > width + 80 || st.y > height * 0.65) {
          streaks.splice(i, 1);
          continue;
        }

        const norm = Math.hypot(st.vx, st.vy);
        const tx = st.x - (st.vx / norm) * st.length;
        const ty = st.y - (st.vy / norm) * st.length;

        const grad = ctx.createLinearGradient(tx, ty, st.x, st.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(1, st.color);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(st.x, st.y);
        ctx.strokeStyle = grad;
        ctx.globalAlpha = st.alpha;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Deep atmospheric obsidian + subtle emerald/cyan studio glow centered behind the 3D droid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_77%_50%,rgba(52,211,153,0.12)_0%,rgba(56,189,248,0.08)_28%,transparent_62%)]" />

      {/* Ambient deep-space starfield & occasional orbital streaks */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      {/* Seamless obsidian readability masks */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090b10]/90 via-[#090b10]/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-transparent to-[#090b10]/35" />

      {/* Full-height continuous SRE telemetry stream: 2 identical 48-line halves (~1250px each) so bottom never runs empty */}
      <div
        aria-hidden="true"
        className="log-stream-mask absolute top-14 right-14 bottom-16 hidden overflow-hidden opacity-75 lg:block"
      >
        <div className="log-stream-track flex flex-col items-end">
          {[0, 1].map((half) => (
            <div
              key={half}
              className="flex shrink-0 flex-col items-end gap-2.5 pb-2.5 font-mono text-xs"
            >
              {[
                ...TELEMETRY_EVENTS,
                ...TELEMETRY_EVENTS,
                ...TELEMETRY_EVENTS,
                ...TELEMETRY_EVENTS,
              ].map((entry, idx) => (
                <div
                  key={`${half}-${entry.msg}-${idx}`}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="text-slate-300/90">{entry.msg}</span>
                  <span
                    className={
                      entry.tag === 'ok'
                        ? 'font-semibold text-emerald-400'
                        : 'font-semibold text-sky-400'
                    }
                  >
                    [{entry.tag}]
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
