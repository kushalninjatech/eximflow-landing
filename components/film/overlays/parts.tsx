import type { CSSProperties, ReactNode } from "react";

type Fx = "rise" | "fade" | "blur" | "pop" | "none";

/**
 * One scroll-driven overlay item. The film engine reads data-in/data-out (shot progress) and writes
 * opacity/transform on this element at scroll rate — so never put positioning transforms on it;
 * position a wrapper instead.
 */
export function Ov({
  in: inP,
  out,
  fx = "rise",
  dur,
  anchor,
  offset,
  className = "",
  style,
  children,
  as: Tag = "div",
}: {
  in: number;
  out: number;
  fx?: Fx;
  dur?: number;
  /** Follow the manifest's tracked point; `offset` is a frame-space nudge "x,y". */
  anchor?: boolean;
  offset?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  as?: "div" | "p" | "li" | "span" | "h2" | "ul" | "ol";
}) {
  // Initial (SSR) state: visible only when the item is on screen at p = 0.
  const initial: CSSProperties = inP <= 0 ? { pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" };
  return (
    <Tag
      data-ov=""
      data-in={inP}
      data-out={out}
      data-fx={fx}
      data-dur={dur}
      data-anchor={anchor ? "" : undefined}
      data-offset={offset}
      className={className}
      style={{ ...initial, ...style }}
    >
      {children}
    </Tag>
  );
}

/** Soft gradient behind copy so text keeps ≥ 4.5:1 over bright frames; colour follows the layer tone. */
export function Scrim({
  in: inP,
  out,
  gradient,
  phone = PHONE_SCRIM,
}: {
  in: number;
  out: number;
  gradient: string;
  /** Phone copy sits at the top of the 9:16 frame, so phones get their own (top-weighted) scrim. */
  phone?: string;
}) {
  return (
    <Ov in={inP} out={out} fx="fade" dur={0.08} className="pointer-events-none absolute inset-0">
      <div aria-hidden className="absolute inset-0 opacity-[var(--scrim-k,1)] phone:hidden" style={{ background: gradient }} />
      <div aria-hidden className="absolute inset-0 hidden opacity-[var(--scrim-k,1)] phone:block" style={{ background: phone }} />
    </Ov>
  );
}

export const scrim = (dir: string, a1: number, stop1: number, a2: number, stop2: number) =>
  `linear-gradient(${dir}, rgb(var(--scrim-rgb) / ${a1}) 0%, rgb(var(--scrim-rgb) / ${a2}) ${stop1}%, rgb(var(--scrim-rgb) / 0) ${stop2}%)`;

const PHONE_SCRIM =
  "linear-gradient(to bottom, rgb(var(--scrim-rgb) / 0.86) 0%, rgb(var(--scrim-rgb) / 0.62) 30%, rgb(var(--scrim-rgb) / 0) 52%)";

export const h2Class =
  "ov-text-shadow font-bold tracking-display text-balance text-[clamp(2.1rem,1rem+3.6vw,5rem)] leading-[1.02] short:text-[clamp(1.6rem,1rem+2.4vw,2.6rem)]";

export const eyebrowClass = "font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cyan sm:text-xs";

export function Dot({ tone }: { tone: "green" | "coral" | "cyan" | "amber" }) {
  const c = {
    green: "bg-[#34d399] shadow-[0_0_8px_rgb(52_211_153/0.8)]",
    coral: "bg-coral shadow-[0_0_8px_rgb(249_125_91/0.8)]",
    cyan: "bg-cyan shadow-[0_0_8px_rgb(10_210_238/0.8)]",
    amber: "bg-[#fbbf24] shadow-[0_0_8px_rgb(251_191_36/0.7)]",
  }[tone];
  return <span aria-hidden className={`inline-block size-1.5 shrink-0 rounded-full ${c}`} />;
}

export function GlassChip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`ov-glass inline-flex items-center gap-2 whitespace-nowrap rounded-chip px-2.5 py-1.5 font-mono text-[0.78rem] leading-none tracking-[-0.01em] ${className}`}
    >
      {children}
    </span>
  );
}

/** Horizontal page gutter for film copy (aligns with the header container). */
export const gutter = "left-[max(1rem,calc((100vw-1240px)/2+2.5rem))] phone:left-4";
export const gutterR = "right-[max(1rem,calc((100vw-1240px)/2+2.5rem))] phone:right-4";
