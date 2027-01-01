import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  return (
    <div style={{ transitionDelay: `${delayMs}ms` }} className={`page-reveal ${className}`}>
      {children}
    </div>
  );
}
