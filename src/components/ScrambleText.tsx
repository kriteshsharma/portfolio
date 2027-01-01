import { useEffect, useState } from 'react';

const GLYPHS = '01#@$%&*<>/\\_=+^~[]{}|';

interface ScrambleTextProps {
  text: string;
  delayMs?: number;
  durationMs?: number;
  className?: string;
}

export function ScrambleText({
  text,
  delayMs = 0,
  durationMs = 820,
  className,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let rafId = 0;
    let startTime = 0;

    const timeoutId = window.setTimeout(() => {
      startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const revealedCount = Math.floor(progress * text.length);

        let result = '';
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === ' ' || ch === '\n') {
            result += ch;
          } else if (i < revealedCount) {
            result += ch;
          } else {
            // Scramble unrevealed characters smoothly
            const idx = Math.floor((Math.random() + (now * 0.01 + i) * 0.13) * GLYPHS.length) % GLYPHS.length;
            result += GLYPHS[idx];
          }
        }

        setDisplay(result);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(text);
        }
      };

      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(rafId);
    };
  }, [text, delayMs, durationMs]);

  return <span className={className}>{display}</span>;
}
