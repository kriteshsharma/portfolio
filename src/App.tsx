import { useCallback, useEffect, useRef, useState } from 'react';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { ImpactMetrics } from './components/ImpactMetrics';
import { Navbar, type PageMeta } from './components/Navbar';
import { SystemsShowcase } from './components/SystemsShowcase';
import { TechStack } from './components/TechStack';
import { SreDroid3D } from './components/SreDroid3D';

const PAGES: PageMeta[] = [
  { id: 'top', label: 'Overview' },
  { id: 'impact', label: 'Impact' },
  { id: 'experience', label: 'Experience' },
  { id: 'systems', label: 'Systems' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

const TRANSITION_LOCK_MS = 680;

export function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const currentPageRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const wipeRef = useRef<HTMLDivElement | null>(null);

  const triggerWipeBar = useCallback(() => {
    const wipe = wipeRef.current;
    if (!wipe) return;
    wipe.style.transition = 'none';
    wipe.style.opacity = '1';
    wipe.style.width = '0%';
    void wipe.offsetWidth;
    wipe.style.transition =
      'width 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease 0.35s';
    wipe.style.width = '100%';
    window.setTimeout(() => {
      if (wipeRef.current) {
        wipeRef.current.style.opacity = '0';
      }
    }, 420);
  }, []);

  const goToPage = useCallback(
    (targetIndex: number) => {
      if (isTransitioningRef.current) return;
      if (targetIndex === currentPageRef.current) return;
      if (targetIndex < 0 || targetIndex >= PAGES.length) return;

      isTransitioningRef.current = true;
      currentPageRef.current = targetIndex;
      triggerWipeBar();

      const targetContainer = pageRefs.current[targetIndex];
      if (targetContainer) {
        targetContainer.scrollTop = 0;
      }

      setCurrentPage(targetIndex);

      window.setTimeout(() => {
        isTransitioningRef.current = false;
      }, TRANSITION_LOCK_MS);
    },
    [triggerWipeBar]
  );

  useEffect(() => {
    // Wheel / Trackpad handler (respects open modals, horizontal carousel swipes, & inner scroll)
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioningRef.current) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 18) return;

      const activeEl = pageRefs.current[currentPageRef.current];
      if (activeEl) {
        const hasOverflow = activeEl.scrollHeight > activeEl.clientHeight + 4;
        if (hasOverflow) {
          const atTop = activeEl.scrollTop <= 2;
          const atBottom =
            activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2;
          if (e.deltaY > 0 && !atBottom) return;
          if (e.deltaY < 0 && !atTop) return;
        }
      }

      if (e.deltaY > 0) {
        goToPage(currentPageRef.current + 1);
      } else {
        goToPage(currentPageRef.current - 1);
      }
    };

    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToPage(currentPageRef.current + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToPage(currentPageRef.current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToPage(PAGES.length - 1);
      }
    };

    // Touch swipe navigation for mobile
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (document.querySelector('[role="dialog"]')) return;
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;
      if (Math.abs(diff) > 45) {
        const activeEl = pageRefs.current[currentPageRef.current];
        if (activeEl) {
          const hasOverflow = activeEl.scrollHeight > activeEl.clientHeight + 4;
          if (hasOverflow) {
            const atTop = activeEl.scrollTop <= 2;
            const atBottom =
              activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2;
            if (diff > 0 && !atBottom) return;
            if (diff < 0 && !atTop) return;
          }
        }
        if (diff > 0) goToPage(currentPageRef.current + 1);
        else goToPage(currentPageRef.current - 1);
      }
    };

    // Intercept in-page anchor links (e.g., "Explore Systems" -> #systems)
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.length <= 1) return;
      const targetId = href.slice(1);
      const targetIdx = PAGES.findIndex((p) => p.id === targetId);
      if (targetIdx !== -1) {
        e.preventDefault();
        goToPage(targetIdx);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [goToPage]);

  const pageComponents = [
    <Hero key="top" />,
    <ImpactMetrics key="impact" />,
    <Experience key="experience" />,
    <SystemsShowcase key="systems" />,
    <TechStack key="stack" />,
    <Contact key="contact" onBackToTop={() => goToPage(0)} />,
  ];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-canvas text-slate-200">
      {/* Emerald Hairline Curtain Transition Wipe */}
      <div ref={wipeRef} className="curtain-wipe" />

      {/* Fixed Top Navigation Bar */}
      <Navbar pages={PAGES} currentPage={currentPage} onNavigate={goToPage} />

      {/* Floating Right-Side Vertical Pager Rail */}
      <aside
        className="fixed top-1/2 right-4 z-[80] hidden -translate-y-1/2 flex-col items-end gap-3 sm:right-6 sm:flex"
        aria-label="Page Indicator"
      >
        <div className="mb-1 font-mono text-[10px] tracking-widest tabular-nums text-emerald-400">
          0{currentPage + 1} / 0{PAGES.length}
        </div>
        {PAGES.map((page, index) => {
          const isActive = index === currentPage;
          return (
            <button
              key={page.id}
              type="button"
              onClick={() => goToPage(index)}
              title={`0${index + 1} ${page.label}`}
              aria-label={`Go to ${page.label}`}
              className={`h-[3px] cursor-pointer rounded-full transition-all ${
                isActive
                  ? 'w-7 bg-emerald-400'
                  : 'w-3 bg-border hover:bg-slate-400'
              }`}
            />
          );
        })}
      </aside>

      {/* Persistent 3D SRE Portfolio Guide Droid (flies from Hero right to Top-Right on Pages 2–6) */}
      <SreDroid3D currentPage={currentPage} />

      {/* Full-Viewport Locked Page Deck */}
      <main id="page-deck">
        {pageComponents.map((pageNode, index) => {
          const stateClass =
            index === currentPage
              ? 'is-active'
              : index < currentPage
                ? 'is-past'
                : 'is-future';

          return (
            <div
              key={PAGES[index].id}
              ref={(el) => {
                pageRefs.current[index] = el;
              }}
              className={`deck-page grid-backdrop ${stateClass}`}
            >
              {pageNode}
            </div>
          );
        })}
      </main>
    </div>
  );
}

export default App;
