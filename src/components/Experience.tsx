import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Languages,
  MapPin,
  X,
} from 'lucide-react';
import { EXPERIENCES, PROFILE, type ExperienceItem } from '../data/portfolio';
import { BracketCorners } from './BracketCorners';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);

  useEffect(() => {
    if (!selectedExp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExp(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedExp]);

  return (
    <section
      id="experience"
      className="flex min-h-full flex-col justify-center pt-14 pb-6"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12 lg:pr-20 xl:px-16 xl:pr-24">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                <Briefcase className="h-3.5 w-3.5" />
                Career Timeline
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Production engineering experience
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400">
              Click any role card to inspect full impact &amp; responsibilities
            </p>
          </div>
        </Reveal>

        {/* Three Compact Cards Side-by-Side (Current Role Highlighted) */}
        <div className="grid gap-5 md:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => {
            const isCurrent = exp.status === 'ACTIVE';

            return (
              <Reveal key={exp.id} delayMs={idx * 100} className="h-full">
              <SpotlightCard
                as="button"
                type="button"
                onClick={() => setSelectedExp(exp)}
                spotlightColor={isCurrent ? 'rgba(52, 211, 153, 0.18)' : 'rgba(56, 189, 248, 0.13)'}
                className={`group flex h-full min-h-[350px] w-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 lg:p-7 ${
                  isCurrent
                    ? 'infra-surface-active hover:-translate-y-1'
                    : 'infra-surface infra-surface-hover opacity-85 hover:opacity-100'
                }`}
              >
                {/* Top highlight bar for current company */}
                {isCurrent && (
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[11px] ${
                        isCurrent ? 'font-medium text-emerald-300' : 'text-slate-400'
                      }`}
                    >
                      {exp.period}
                    </span>
                    {isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-emerald-200">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        CURRENT ROLE
                      </span>
                    ) : (
                      <span className="rounded-full border border-border bg-canvas/80 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                        {exp.status === 'FOUNDATION' ? 'INTERN' : 'PAST'}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`mt-4 font-display text-2xl font-bold transition-colors ${
                      isCurrent
                        ? 'text-white'
                        : 'text-slate-100 group-hover:text-emerald-300'
                    }`}
                  >
                    {exp.company}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isCurrent ? 'text-emerald-300' : 'text-sky-300/90'
                    }`}
                  >
                    {exp.role}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4">
                    {exp.highlights.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs text-slate-400">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                            isCurrent ? 'bg-emerald-400' : 'bg-sky-400/75'
                          }`}
                        />
                        <span className="line-clamp-2 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                          isCurrent
                            ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-100'
                            : 'border-border bg-canvas/80 text-slate-300'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {exp.stack.length > 4 && (
                      <span className="rounded border border-border/60 bg-canvas/50 px-2 py-0.5 font-mono text-[10px] text-slate-500">
                        +{exp.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-4 flex items-center justify-between border-t pt-3 font-mono text-xs ${
                      isCurrent
                        ? 'border-emerald-500/25 text-emerald-300'
                        : 'border-border/60 text-slate-400 group-hover:text-emerald-400'
                    }`}
                  >
                    <span className="relative inline-flex h-[1.3em] flex-col overflow-hidden leading-[1.3]">
                      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        View full details
                      </span>
                      <span
                        aria-hidden="true"
                        className="block transition-transform duration-300 ease-out group-hover:-translate-y-full"
                      >
                        cat {exp.id}.log
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Education & Languages Band */}
        <Reveal delayMs={220}>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <SpotlightCard as="div" className="infra-surface infra-surface-hover rounded-xl p-5 md:col-span-2">
            <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {PROFILE.education.institution}
                </h3>
                <p className="text-sm text-slate-300">{PROFILE.education.degree}</p>
              </div>
              <div className="font-mono text-xs text-slate-400 sm:text-right">
                <p>{PROFILE.education.period}</p>
                <p className="mt-0.5 text-emerald-300">CGPA: {PROFILE.education.cgpa}</p>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            as="div"
            spotlightColor="rgba(56, 189, 248, 0.14)"
            className="infra-surface infra-surface-hover rounded-xl p-5"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
              <Languages className="h-4 w-4" />
              Languages
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {PROFILE.languages.map((lang) => (
                <li key={lang} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  {lang}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>
        </Reveal>
      </div>

      {/* Role Detail Modal */}
      {selectedExp && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-modal-title"
          onClick={() => setSelectedExp(null)}
        >
          <div
            className="infra-surface animate-modal-in relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3
                    id="exp-modal-title"
                    className="font-display text-2xl font-bold text-white"
                  >
                    {selectedExp.company}
                  </h3>
                  {selectedExp.status === 'ACTIVE' && (
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      CURRENT ROLE
                    </span>
                  )}
                </div>
                <p className="mt-1 text-base font-medium text-sky-300">{selectedExp.role}</p>
                <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-400">
                  <span>{selectedExp.period}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                    {selectedExp.location}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedExp(null)}
                className="btn-bracket shrink-0 cursor-pointer rounded-lg border border-border bg-canvas/80 p-1.5 text-slate-400"
                aria-label="Close role details"
              >
                <BracketCorners />
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 border-t border-border/80 pt-5 text-sm leading-relaxed text-slate-300">
              {selectedExp.summary}
            </p>

            <h4 className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Key Contributions &amp; Impact
            </h4>
            <ul className="mt-3 space-y-2.5">
              {selectedExp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/90" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
              {selectedExp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
