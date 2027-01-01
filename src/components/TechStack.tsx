import { useState } from 'react';
import { Branches, Cabinet, Phosphor, Relay } from '@lucasmarkes/hairline/react';
import { Server, TerminalSquare } from 'lucide-react';
import { STACK_DOMAINS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const DOMAIN_FIGURE_LABELS: Record<string, string> = {
  cloud: '12-blade server rack · move pointer to inspect',
  k8s: 'service mesh relay · move pointer across nodes',
  observability: '7×7 telemetry matrix · move pointer to trace',
  automation: 'pipeline commit graph · move pointer to inspect',
};

function DomainHairlineFigure({
  domainId,
  onRead,
}: {
  domainId: string;
  onRead: (caption: string) => void;
}) {
  const sharedProps = {
    theme: 'dark' as const,
    intensity: 0.75,
    play: true,
    onRead,
    className: 'mx-auto w-full max-w-[290px]',
  };

  switch (domainId) {
    case 'cloud':
      return <Cabinet {...sharedProps} label="Cloud infrastructure server blade rack" />;
    case 'k8s':
      return <Relay {...sharedProps} label="Kubernetes cluster relay topology" />;
    case 'observability':
      return <Phosphor {...sharedProps} label="Observability telemetry phosphor matrix" />;
    case 'automation':
      return <Branches {...sharedProps} label="CI/CD automation commit graph" />;
    default:
      return <Cabinet {...sharedProps} label="Infrastructure server rack" />;
  }
}

export function TechStack() {
  const [activeDomainId, setActiveDomainId] = useState(STACK_DOMAINS[0].id);
  const [figureReadout, setFigureReadout] = useState('');
  const activeDomain =
    STACK_DOMAINS.find((domain) => domain.id === activeDomainId) ?? STACK_DOMAINS[0];

  return (
    <section
      id="stack"
      className="flex min-h-full flex-col justify-center pt-14 pb-6"
    >
      <div className="w-full px-6 sm:px-10 lg:px-12 lg:pr-20 xl:px-16 xl:pr-24">
        <Reveal>
          <div className="mb-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-sky-400">
              <Server className="h-3.5 w-3.5" />
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Cloud, container &amp; observability stack
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
              Production-tested tooling across cloud providers, Kubernetes orchestration, telemetry
              platforms, and infrastructure automation.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Domain Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {STACK_DOMAINS.map((domain) => {
                const isSelected = domain.id === activeDomain.id;
                return (
                  <SpotlightCard
                    key={domain.id}
                    as="button"
                    type="button"
                    spotlightColor={
                      isSelected ? 'rgba(52, 211, 153, 0.18)' : 'rgba(56, 189, 248, 0.13)'
                    }
                    onClick={() => {
                      setActiveDomainId(domain.id);
                      setFigureReadout('');
                    }}
                    className={`group flex min-h-[215px] cursor-pointer flex-col justify-between rounded-xl p-6 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60 ${
                      isSelected
                        ? 'infra-surface-active -translate-y-0.5'
                        : 'infra-surface opacity-75 hover:-translate-y-0.5 hover:border-slate-600 hover:opacity-100'
                    }`}
                  >
                    {/* Top emerald accent bar when selected */}
                    <span
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 transition-opacity duration-300 ${
                        isSelected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`font-display text-base font-semibold transition-colors ${
                          isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'
                        }`}
                      >
                        {domain.name}
                      </h3>
                      <span
                        className={`h-2 w-2 rounded-full transition-all duration-300 ${
                          isSelected ? 'bg-emerald-400' : 'bg-slate-600'
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {domain.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {domain.items.map((item) => (
                        <span
                          key={item}
                          className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors duration-300 ${
                            isSelected
                              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100'
                              : 'border-border bg-canvas/80 text-slate-300'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {/* Interactive Cluster Inspector + Pointer-Reactive Hairline Isometric Figure */}
            <div className="infra-surface flex flex-col overflow-hidden rounded-2xl border-white/10 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-border bg-canvas/90 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <TerminalSquare className="h-4 w-4 text-emerald-400" />
                  <span>cluster-inspector</span>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-emerald-300/85">
                  {figureReadout ? `signal: ${figureReadout}` : 'ns: production'}
                </span>
              </div>

              {/* Hairline Pointer-Reactive Isometric Stage */}
              <div className="hairline-stage flex items-center justify-center border-b border-border/80 bg-canvas px-4 py-3">
                <DomainHairlineFigure
                  key={activeDomain.id}
                  domainId={activeDomain.id}
                  onRead={setFigureReadout}
                />
              </div>

              <div
                key={`yaml-${activeDomain.id}`}
                className="animate-fade-up flex-1 bg-canvas/60 px-5 py-4 font-mono text-xs leading-6"
              >
                <div className="flex items-start gap-2 break-all text-emerald-400">
                  <span className="select-none text-slate-500">$</span>
                  <span>{activeDomain.cliCommand}</span>
                </div>

                <div className="mt-3 space-y-0.5">
                  {activeDomain.yamlLines.map((line, idx) => {
                    const colonIdx = line.indexOf(':');
                    const hasKey = colonIdx !== -1;
                    const keyPart = hasKey ? line.slice(0, colonIdx + 1) : line;
                    const valuePart = hasKey ? line.slice(colonIdx + 1) : '';

                    return (
                      <div key={`${activeDomain.id}-${idx}`} className="flex items-start gap-3">
                        <span className="w-4 shrink-0 select-none text-right tabular-nums text-slate-600">
                          {idx + 1}
                        </span>
                        <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">
                          <span className="text-sky-300">{keyPart}</span>
                          <span className="text-slate-300">{valuePart}</span>
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-border bg-panel/60 px-4 py-2.5 font-mono text-[11px] text-slate-400">
                {DOMAIN_FIGURE_LABELS[activeDomain.id] ??
                  'Select any capability domain to inspect its manifest'}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
