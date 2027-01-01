export interface PageMeta {
  id: string;
  label: string;
}

interface NavbarProps {
  pages: PageMeta[];
  currentPage: number;
  onNavigate: (index: number) => void;
}

export function Navbar({ pages, currentPage, onNavigate }: NavbarProps) {
  const stepLabel = `0${currentPage + 1} / 0${pages.length}`;

  return (
    <header className="fixed top-0 right-0 left-0 z-[80] w-full border-b border-white/10 bg-[#0b0e15]/95 backdrop-blur-xl">
      <div className="flex h-12 w-full items-stretch justify-between">
        {/* Left: Terminal Prompt Session Anchor */}
        <button
          type="button"
          onClick={() => onNavigate(0)}
          className="group flex shrink-0 cursor-pointer items-center gap-2 border-r border-white/10 px-4 text-left font-mono text-xs font-medium tracking-tight transition-colors hover:bg-white/[0.03] focus:outline-none sm:px-5 sm:text-sm"
          aria-label="Kritesh Sharma home"
        >
          <span className="font-bold text-emerald-400">&gt;_</span>
          <span className="flex items-center">
            <span className="text-emerald-400">kritesh@ap-south-1</span>
            <span className="text-slate-500">:</span>
            <span className="text-sky-300">~</span>
            <span className="ml-0.5 text-emerald-400">$</span>
            <span
              aria-hidden="true"
              className="terminal-cursor ml-1 inline-block h-[1.05em] w-[0.5em] bg-slate-200 align-middle"
            />
          </span>
        </button>

        {/* Center/Full-Width: Terminal Tabs Strip */}
        <nav
          className="hidden flex-1 items-stretch overflow-hidden font-mono text-xs md:flex"
          aria-label="Primary navigation"
        >
          {pages.map((page, index) => {
            const isActive = index === currentPage;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onNavigate(index)}
                className={`relative flex shrink-0 cursor-pointer items-center gap-2 border-r border-white/[0.08] px-4 transition-colors focus:outline-none lg:px-5 ${
                  isActive
                    ? 'border-t-2 border-t-emerald-400 bg-canvas text-white'
                    : 'border-t-2 border-t-transparent bg-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? 'text-emerald-400' : 'text-slate-600'
                  }`}
                >
                  0{index + 1}
                </span>
                <span className="lowercase">{page.label}.sh</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Session Telemetry / Mobile Step Indicator */}
        <div className="flex shrink-0 items-center border-l border-white/10 px-4 font-mono text-[11px] sm:px-5">
          <span className="hidden items-center gap-2 text-slate-400 md:inline-flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-slate-300">zsh</span>
            <span className="text-slate-600">|</span>
            <span className="tabular-nums text-emerald-400">{stepLabel}</span>
          </span>
          <span className="tabular-nums text-emerald-400 md:hidden">{stepLabel}</span>
        </div>
      </div>
    </header>
  );
}
