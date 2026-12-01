import type { ReactNode } from "react";

/**
 * Shared type for the sections after the product tour (docs/plans/L7-redesign.md):
 * big, left-aligned display headlines, a quiet sentence-case kicker, 18–20px body.
 */

type Tone = "dark" | "light";

/** Section headline: Geist 800, −0.04em, clamp(2.75rem → 6.5rem). */
export const display =
  "text-balance font-extrabold leading-[0.96] tracking-[-0.04em] text-[clamp(2.75rem,1.2rem+5vw,6.5rem)]";

/** A smaller display size for headlines that share the row with something else. */
export const displaySm =
  "text-balance font-extrabold leading-[0.98] tracking-[-0.04em] text-[clamp(2.5rem,1.1rem+3.6vw,5rem)]";

export const body = "text-pretty text-[1.125rem] leading-[1.6] sm:text-[1.25rem]";

const kickerTone: Record<Tone, string> = {
  dark: "text-white/65",
  light: "text-ink/75",
};

/** Sentence-case label above a headline. Not an all-caps eyebrow. */
export function Kicker({ tone = "dark", children, className = "" }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.005em] ${kickerTone[tone]} ${className}`}>
      <span aria-hidden className={`h-px w-6 ${tone === "dark" ? "bg-white/35" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}
