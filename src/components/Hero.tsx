import { ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { LiveSreBackdrop } from './LiveSreBackdrop';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';
import { ScrambleText } from './ScrambleText';
import { SkillMarquee } from './SkillMarquee';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-full flex-col justify-between overflow-hidden pt-14 pb-0"
    >
      {/* Live Animated SRE Ambient Backdrop & Diffused Telemetry Logs */}
      <LiveSreBackdrop />

      {/* Full-Screen Frameless Terminal Session + 3D SRE Droid */}
      <div className="relative z-10 flex w-full flex-1 items-center px-6 py-4 sm:px-10 lg:px-12 lg:pr-14 xl:px-16 xl:pr-16">
        <div className="flex w-full flex-col items-center justify-between gap-8 lg:flex-row lg:gap-10">
          {/* Left Column: Richer Full-Width Terminal Session with Deciphering Load Reveal */}
          <div className="w-full space-y-5 text-left lg:w-[58%]">
            {/* Command 1: whoami */}
            <Reveal delayMs={0}>
              <div>
                <p className="font-mono text-xs text-slate-400 sm:text-sm">
                  <span className="text-emerald-400">kritesh@ap-south-1</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-sky-300">~</span>
                  <span className="text-emerald-400">$</span>{' '}
                  <ScrambleText text="whoami" delayMs={40} durationMs={380} className="text-slate-200" />
                </p>

                <h1 className="mt-3 font-mono text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.75rem] lg:leading-[1.04]">
                  <ScrambleText text={PROFILE.name} delayMs={100} durationMs={860} />
                </h1>

                <p className="mt-3 font-mono text-sm font-medium text-emerald-300 sm:text-lg">
                  <ScrambleText
                    text="Staff Engineer – Cloud Operations @ Druva"
                    delayMs={220}
                    durationMs={820}
                  />{' '}
                  <span className="text-slate-500">//</span>{' '}
                  <ScrambleText
                    text="SRE · DevOps · Cloud"
                    delayMs={380}
                    durationMs={640}
                    className="text-sky-300"
                  />
                </p>
              </div>
            </Reveal>

            {/* Command 2: cat about.txt */}
            <Reveal delayMs={90}>
              <div className="animate-hero-enter" style={{ animationDelay: '340ms' }}>
                <p className="font-mono text-xs text-slate-400 sm:text-sm">
                  <span className="text-emerald-400">kritesh@ap-south-1</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-sky-300">~</span>
                  <span className="text-emerald-400">$</span>{' '}
                  <ScrambleText
                    text="cat about.txt"
                    delayMs={340}
                    durationMs={420}
                    className="text-slate-200"
                  />
                </p>
                <p className="mt-3 max-w-3xl font-sans text-base leading-relaxed text-slate-300 sm:text-lg">
                  I&apos;m <span className="font-semibold text-white">{PROFILE.name}</span>,{' '}
                  {PROFILE.title}. {PROFILE.summary}
                </p>
              </div>
            </Reveal>

            {/* Command 3: ./explore.sh */}
            <Reveal delayMs={170}>
              <div className="animate-hero-enter" style={{ animationDelay: '480ms' }}>
                <p className="mb-4 font-mono text-xs text-slate-400 sm:text-sm">
                  <span className="text-emerald-400">kritesh@ap-south-1</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-sky-300">~</span>
                  <span className="text-emerald-400">$</span>{' '}
                  <ScrambleText
                    text="./explore.sh"
                    delayMs={480}
                    durationMs={420}
                    className="text-slate-200"
                  />
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <MagneticButton
                    as="a"
                    href="#systems"
                    variant="primary"
                    label="Explore Systems"
                    hoverLabel="cd ~/systems"
                    leftIcon={<span>&gt;_</span>}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    className="px-6 py-3"
                  />

                  <MagneticButton
                    as="a"
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="bracket"
                    label="Resume"
                    hoverLabel="open resume.pdf"
                    leftIcon={<Download className="h-3.5 w-3.5 text-emerald-400" />}
                  />

                  <MagneticButton
                    as="a"
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel="LinkedIn profile"
                    variant="bracket"
                    label="LinkedIn"
                    hoverLabel="open linkedin"
                    leftIcon={
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-sky-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    }
                  />

                  <MagneticButton
                    as="a"
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    ariaLabel="GitHub profile"
                    variant="bracket"
                    label="GitHub"
                    hoverLabel="git remote -v"
                    leftIcon={
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5 text-slate-300"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    }
                  />
                </div>
              </div>
            </Reveal>

            {/* Command 4: Location + Live SRE Quick Telemetry Strip */}
            <Reveal delayMs={240}>
              <div
                className="animate-hero-enter space-y-3 pt-1 font-mono text-xs sm:text-sm"
                style={{ animationDelay: '600ms' }}
              >
                <div>
                  <p className="text-slate-400">
                    <span className="text-emerald-400">kritesh@ap-south-1</span>
                    <span className="text-slate-500">:</span>
                    <span className="text-sky-300">~</span>
                    <span className="text-emerald-400">$</span>{' '}
                    <ScrambleText
                      text="echo $LOCATION"
                      delayMs={600}
                      durationMs={420}
                      className="text-slate-200"
                    />
                  </p>
                  <p className="mt-1 text-slate-300">
                    <ScrambleText
                      text={`${PROFILE.location} (ap-south-1 · IST)`}
                      delayMs={680}
                      durationMs={700}
                    />
                  </p>
                </div>

                {/* Compact SRE Telemetry Summary Row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="font-semibold tabular-nums text-white">723+</span> Lambdas Py3.11
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
                    <span className="font-semibold tabular-nums text-white">+25%</span> NIST Posture
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    <span className="font-semibold tabular-nums text-white">AL16→23</span> Fleet Migrated
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span className="font-semibold tabular-nums text-white">99.99%</span> SLO Focus
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column Spacer: occupied seamlessly by the persistent floating 3D SRE Guide Droid */}
          <div aria-hidden="true" className="hidden w-full shrink-0 lg:block lg:w-[42%]" />
        </div>
      </div>

      {/* Floating Borderless Service Logos Blending Into Page */}
      <Reveal delayMs={220} className="relative z-10 w-full">
        <SkillMarquee />
      </Reveal>
    </section>
  );
}
