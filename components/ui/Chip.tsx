import type { HTMLAttributes, ReactNode } from "react";

type Tone = "glass" | "light" | "cyan" | "coral" | "outline";
type Dot = "cyan" | "coral" | "green" | "amber" | "muted";

const tones: Record<Tone, string> = {
  glass: "glass text-white/90",
  light: "bg-white text-ink border border-ink/10 shadow-[0_1px_2px_rgb(15_21_32/0.06)]",
  cyan: "bg-cyan/12 text-[#0a6b7a] border border-cyan/30",
  coral: "bg-coral/12 text-[#b44a2c] border border-coral/35",
  outline: "border border-current/20 text-current",
};

const dots: Record<Dot, string> = {
  cyan: "bg-cyan shadow-[0_0_8px_rgb(10_210_238/0.8)]",
  coral: "bg-coral shadow-[0_0_8px_rgb(249_125_91/0.8)]",
  green: "bg-[#34d399] shadow-[0_0_8px_rgb(52_211_153/0.7)]",
  amber: "bg-[#fbbf24]",
  muted: "bg-current opacity-40",
};

/** Mono pill for codes, numbers and statuses (EXP-0418, INNSA → DEHAM, 18 h). */
export function Chip({
  tone = "glass",
  dot,
  className = "",
  children,
  ...rest
}: { tone?: Tone; dot?: Dot; children: ReactNode } & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-chip px-2.5 py-1 font-mono text-[0.78rem] leading-5 tracking-[-0.01em] ${tones[tone]} ${className}`}
      {...rest}
    >
      {dot && <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${dots[dot]}`} />}
      {children}
    </span>
  );
}
