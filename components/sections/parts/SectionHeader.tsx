import type { CSSProperties } from "react";

type Tone = "light" | "dark";

/** Eyebrow colours chosen for >= 4.5:1 on paper/white (light) and navy (dark). */
export const eyebrowTone: Record<Tone, string> = {
  light: "text-[#0a6b7a]",
  dark: "text-cyan",
};

export function Eyebrow({ tone = "light", children, className = "" }: { tone?: Tone; children: string; className?: string }) {
  return (
    <p className={`font-mono text-[0.75rem] font-medium uppercase tracking-[0.16em] ${eyebrowTone[tone]} ${className}`}>
      {children}
    </p>
  );
}

/** Eyebrow + one h2 + lede, with the section reveal stagger. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  lede,
  tone = "light",
  align = "left",
  as: Heading = "h2",
  className = "",
}: {
  id: string;
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: Tone;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const center = align === "center";
  return (
    <header className={`${center ? "mx-auto text-center" : ""} max-w-[46rem] ${className}`}>
      <div data-reveal>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </div>
      <Heading
        id={id}
        data-reveal
        style={{ "--reveal-i": 1 } as CSSProperties}
        className={`mt-4 text-balance text-h2 font-bold tracking-display ${tone === "dark" ? "text-white" : "text-ink"}`}
      >
        {title}
      </Heading>
      {lede && (
        <p
          data-reveal
          style={{ "--reveal-i": 2 } as CSSProperties}
          className={`mt-5 text-pretty text-lede ${center ? "mx-auto" : ""} max-w-[38rem] ${
            tone === "dark" ? "text-white/70" : "text-muted"
          }`}
        >
          {lede}
        </p>
      )}
    </header>
  );
}

/** Shorthand for the reveal stagger custom property. */
export function ri(i: number): CSSProperties {
  return { "--reveal-i": i } as CSSProperties;
}
