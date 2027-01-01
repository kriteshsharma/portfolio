import { useState, type ReactNode } from 'react';
import { BracketCorners } from './BracketCorners';

interface SharedProps {
  label: string;
  hoverLabel: string;
  variant?: 'primary' | 'bracket';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

type MagneticLinkProps = SharedProps & {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
  download?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

type MagneticBtnProps = SharedProps & {
  as: 'button';
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export type MagneticButtonProps = MagneticLinkProps | MagneticBtnProps;

export function MagneticButton(props: MagneticButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const variant = props.variant ?? 'bracket';

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const strengthX = variant === 'primary' ? 14 : 10;
    const strengthY = variant === 'primary' ? 9 : 6;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * strengthX;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * strengthY;
    setPos({ x, y });
  }

  function handleMouseLeave() {
    setPos({ x: 0, y: 0 });
  }

  const baseClass =
    variant === 'primary'
      ? 'btn-primary-sre group inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-gradient-to-r from-emerald-400 to-teal-300 px-5 py-2.5 font-mono text-xs font-bold tracking-wide text-[#061310] shadow-[0_0_24px_rgba(52,211,153,0.28)] active:scale-[0.97] sm:text-sm'
      : 'btn-bracket group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#0b0e15]/80 px-4 py-2.5 font-mono text-xs font-medium text-slate-100 backdrop-blur-sm active:scale-[0.97]';

  const combinedClass = `${baseClass} ${props.className ?? ''}`.trim();
  const style = {
    transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`,
  };

  const innerContent = (
    <>
      {variant === 'bracket' && <BracketCorners />}
      {props.leftIcon && (
        <span className="shrink-0 transition-transform duration-300 group-hover:scale-110">
          {props.leftIcon}
        </span>
      )}
      <span className="relative inline-flex h-[1.3em] flex-col overflow-hidden text-left leading-[1.3]">
        <span className="block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full">
          {props.label}
        </span>
        <span
          aria-hidden="true"
          className="block whitespace-nowrap transition-transform duration-300 ease-out group-hover:-translate-y-full"
        >
          {props.hoverLabel}
        </span>
      </span>
      {props.rightIcon && (
        <span className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1">
          {props.rightIcon}
        </span>
      )}
    </>
  );

  if (props.as === 'a') {
    return (
      <a
        href={props.href}
        target={props.target}
        rel={props.rel}
        download={props.download}
        onClick={props.onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        aria-label={props.ariaLabel}
        className={combinedClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      aria-label={props.ariaLabel}
      className={combinedClass}
    >
      {innerContent}
    </button>
  );
}
