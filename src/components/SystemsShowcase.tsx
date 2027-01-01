import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  Shield,
  Workflow,
  X,
} from 'lucide-react';
import {
  SYSTEM_CASE_STUDIES,
  type ArchitectureNode,
  type SystemCaseStudy,
} from '../data/portfolio';
import { BracketCorners } from './BracketCorners';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

const NODE_TONE_CLASSES: Record<ArchitectureNode['tone'], string> = {
  emerald: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200',
  cyan: 'border-sky-500/35 bg-sky-500/10 text-sky-200',
  amber: 'border-amber-500/35 bg-amber-500/10 text-amber-200',
  slate: 'border-border bg-canvas text-slate-200',
};

const NODE_ACTIVE_RING: Record<ArchitectureNode['tone'], string> = {
  emerald: 'border-[#34D399] bg-emerald-500/20 shadow-[0_0_18px_rgba(74,222,128,0.28)]',
  cyan: 'border-sky-400 bg-sky-500/20 shadow-[0_0_18px_rgba(56,189,248,0.28)]',
  amber: 'border-amber-400 bg-amber-500/20 shadow-[0_0_18px_rgba(251,191,36,0.25)]',
  slate: 'border-slate-400 bg-slate-500/20 shadow-[0_0_16px_rgba(148,163,184,0.22)]',
};

function renderNodeShape(tone: ArchitectureNode['tone']) {
  switch (tone) {
    case 'emerald':
      return <Cpu className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />;
    case 'cyan':
      return <Workflow className="h-3.5 w-3.5 shrink-0 text-sky-400" />;
    case 'amber':
      return <Shield className="h-3.5 w-3.5 shrink-0 text-amber-400" />;
    default:
      return <Activity className="h-3.5 w-3.5 shrink-0 text-slate-300" />;
  }
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function SystemsShowcase() {
  const total = SYSTEM_CASE_STUDIES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<{ studyId: string; idx: number } | null>(null);
  const [detailStudy, setDetailStudy] = useState<SystemCaseStudy | null>(null);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);
  const wheelLockRef = useRef(0);

  const goPrev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  // Keyboard navigation: Esc for modal, ArrowLeft / ArrowRight for cards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (detailStudy) {
        if (e.key === 'Escape') setDetailStudy(null);
        return;
      }
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailStudy, goNext, goPrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    didDrag.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 6) {
      didDrag.current = true;
    }
    setDragPx(Math.max(-180, Math.min(180, delta)));
  };

  const finishDrag = () => {
    if (dragStartX.current === null) return;
    if (dragPx > 55) {
      goPrev();
    } else if (dragPx < -55) {
      goNext();
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragPx(0);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontalDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
          ? e.deltaY
          : 0;

    if (Math.abs(horizontalDelta) < 12) return;
    e.stopPropagation();

    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;

    if (horizontalDelta > 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <section
      id="systems"
      className="flex min-h-full flex-col justify-center overflow-hidden pt-20 pb-12"
    >
      <div className="w-full">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 lg:pr-24">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-emerald-400">
                  <Layers className="h-3.5 w-3.5" />
                  Systems &amp; Architecture
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Infrastructure case studies &amp; builds
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  className="btn-bracket inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-panel text-slate-300"
                  aria-label="Previous case study"
                >
                  <BracketCorners />
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="btn-bracket inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-panel text-slate-300"
                  aria-label="Next case study"
                >
                  <BracketCorners />
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Continuous Sliding Coverflow Carousel */}
        <Reveal delayMs={120}>
          <div
            className="mx-auto w-full max-w-[1560px] cursor-grab px-4 select-none active:cursor-grabbing sm:px-8 lg:pr-16"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
            onWheel={handleWheel}
          >
            <div className="relative mx-auto h-[490px] w-full sm:h-[450px]">
              {SYSTEM_CASE_STUDIES.map((study, idx) => {
                const offset = getCircularOffset(idx, activeIndex, total);
                const isCenter = offset === 0;
                const isSide = Math.abs(offset) === 1;

                // GPU-accelerated physical slide positions
                const translatePercent = offset * 86;
                const scale = isCenter ? 1 : isSide ? 0.87 : 0.74;
                const opacity = isCenter ? 1 : isSide ? 0.42 : 0;
                const zIndex = isCenter ? 30 : isSide ? 20 : 10;

                return (
                  <article
                    key={study.id}
                    onClick={() => {
                      if (didDrag.current) return;
                      if (offset === -1) goPrev();
                      else if (offset === 1) goNext();
                    }}
                    style={{
                      transform: `translate3d(calc(-50% + ${translatePercent}% + ${dragPx}px), -50%, 0) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: isCenter || isSide ? 'auto' : 'none',
                      transition: isDragging
                        ? 'opacity 250ms ease'
                        : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 550ms cubic-bezier(0.22, 1, 0.36, 1), border-color 400ms ease, box-shadow 400ms ease',
                    }}
                    className={`infra-surface absolute top-1/2 left-1/2 flex h-full w-[92%] max-w-[740px] flex-col justify-between rounded-2xl p-6 will-change-transform sm:p-8 ${
                      isCenter
                        ? 'border-emerald-500/45 shadow-[0_24px_60px_-20px_rgba(16,185,129,0.28)] ring-1 ring-emerald-500/20'
                        : 'cursor-pointer hover:opacity-70'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                            isCenter
                              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                              : 'border-border bg-canvas/70 text-slate-400'
                          }`}
                        >
                          <Cpu className="h-3 w-3" />
                          {study.code} · {study.category}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {study.context}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {study.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-300">
                        {study.summary}
                      </p>

                      {/* Interactive Architecture Flow */}
                      <div className="mt-5 rounded-xl border border-border/90 bg-canvas/80 p-3.5">
                        <div className="mb-2.5 flex items-center justify-between gap-2">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                            Architecture Flow
                          </p>
                          <span className="truncate font-mono text-[10px] text-emerald-300/90">
                            {hoveredNode?.studyId === study.id
                              ? `hop 0${hoveredNode.idx + 1} · ${study.architecture[hoveredNode.idx].label} (${study.architecture[hoveredNode.idx].sublabel})`
                              : 'hover node to trace hop'}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-nowrap sm:items-center sm:justify-between sm:gap-1">
                          {study.architecture.map((node, nodeIdx) => {
                            const isNodeActive =
                              hoveredNode?.studyId === study.id && hoveredNode.idx === nodeIdx;
                            return (
                              <div
                                key={node.label}
                                className="flex min-w-0 flex-1 items-center gap-1"
                              >
                                <div
                                  onMouseEnter={() =>
                                    setHoveredNode({ studyId: study.id, idx: nodeIdx })
                                  }
                                  onMouseLeave={() => setHoveredNode(null)}
                                  className={`flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded-lg border px-2 py-1.5 transition-all duration-200 hover:-translate-y-0.5 ${
                                    isNodeActive
                                      ? NODE_ACTIVE_RING[node.tone]
                                      : NODE_TONE_CLASSES[node.tone]
                                  }`}
                                >
                                  {renderNodeShape(node.tone)}
                                  <div className="min-w-0">
                                    <p className="truncate font-mono text-[10.5px] font-semibold leading-tight">
                                      {node.label}
                                    </p>
                                    <p className="mt-0.5 truncate font-mono text-[9.5px] opacity-75">
                                      {node.sublabel}
                                    </p>
                                  </div>
                                </div>
                                {nodeIdx < study.architecture.length - 1 && (
                                  <div
                                    aria-hidden="true"
                                    className="relative hidden w-4 shrink-0 items-center overflow-hidden sm:flex"
                                  >
                                    <span className="h-px w-full bg-slate-700" />
                                    <span
                                      style={{ animationDelay: `${nodeIdx * 320}ms` }}
                                      className="animate-packet absolute left-0 h-1.5 w-1.5 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399]"
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {study.stack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border bg-panel px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {isCenter ? (
                        <MagneticButton
                          as="button"
                          variant="bracket"
                          label="Inspect Details"
                          hoverLabel="kubectl describe"
                          rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailStudy(study);
                          }}
                          className="border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-emerald-300"
                        />
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                          {offset === -1 ? (
                            <>
                              <ChevronLeft className="h-3.5 w-3.5" />
                              Previous
                            </>
                          ) : (
                            <>
                              Next
                              <ChevronRight className="h-3.5 w-3.5" />
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Apple-style Pill Pagination Indicators */}
            <div
              className="mt-6 flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Case study slides"
            >
              {SYSTEM_CASE_STUDIES.map((study, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={study.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${study.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      isActive ? 'w-7 bg-[#34D399]' : 'w-2 bg-slate-600 hover:bg-slate-400'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Case Study Full Detail Modal */}
      {detailStudy && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="study-modal-title"
          onClick={() => setDetailStudy(null)}
        >
          <div
            className="infra-surface animate-modal-in relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <Cpu className="h-3.5 w-3.5" />
                  {detailStudy.code} · {detailStudy.category}
                </span>
                <h3
                  id="study-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {detailStudy.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">{detailStudy.context}</p>
              </div>

              <button
                type="button"
                onClick={() => setDetailStudy(null)}
                className="btn-bracket shrink-0 cursor-pointer rounded-lg border border-border bg-canvas/80 p-1.5 text-slate-400"
                aria-label="Close case study details"
              >
                <BracketCorners />
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{detailStudy.summary}</p>

            <div className="mt-5 rounded-xl border border-border bg-canvas/80 p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Architecture Flow
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {detailStudy.architecture.map((node, idx) => (
                  <div key={node.label} className="flex items-center gap-2">
                    <div
                      className={`rounded-lg border px-3 py-1.5 ${NODE_TONE_CLASSES[node.tone]}`}
                    >
                      <p className="font-mono text-xs font-semibold">{node.label}</p>
                      <p className="mt-0.5 font-mono text-[10px] opacity-75">{node.sublabel}</p>
                    </div>
                    {idx < detailStudy.architecture.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <h4 className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Key Engineering Outcomes
            </h4>
            <ul className="mt-3 space-y-2.5">
              {detailStudy.impact.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
              {detailStudy.stack.map((tech) => (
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
