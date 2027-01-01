import { useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'article' | 'div' | 'button';
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'article',
  type = 'button',
  onClick,
  spotlightColor = 'rgba(52, 211, 153, 0.14)',
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--spot-opacity', '1');
  }

  function handleMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  }

  const spotlightOverlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
      style={{
        opacity: 'var(--spot-opacity, 0)',
        background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 68%)`,
      }}
    />
  );

  if (as === 'button') {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type={type}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden ${className}`}
      >
        {spotlightOverlay}
        {children}
      </button>
    );
  }

  if (as === 'div') {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative overflow-hidden ${className}`}
      >
        {spotlightOverlay}
        {children}
      </div>
    );
  }

  return (
    <article
      ref={ref as React.RefObject<HTMLElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      {spotlightOverlay}
      {children}
    </article>
  );
}
