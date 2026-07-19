"use client";

import { useRef, useState, type ReactNode, type MouseEvent } from "react";

type Variant = "solid" | "outline" | "ghost";

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    setPos({ x: x * 0.25, y: y * 0.25 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 will-change-transform";

  const styles: Record<Variant, string> = {
    solid:
      "bg-[var(--color-orange)] text-[var(--color-charcoal)] hover:bg-[var(--color-orange-deep)] glow-orange",
    outline:
      "border border-[var(--color-ink)]/20 text-[var(--color-ink)] hover:border-[var(--color-orange)] hover:text-[var(--color-orange-deep)]",
    ghost:
      "border border-white/20 text-[var(--color-warmwhite)] hover:border-[var(--color-orange)] hover:text-[var(--color-orange)]",
  };

  const style = {
    transform: `translate(${pos.x}px, ${pos.y}px)`,
    transition: "transform 0.2s cubic-bezier(0.16,1,0.3,1)",
  };

  const content = <span className="relative">{children}</span>;

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={`${base} ${styles[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
