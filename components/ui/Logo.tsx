/* eslint-disable @next/next/no-img-element -- tiny pre-sized brand assets; next/image adds nothing here */

type Variant = "on-dark" | "on-light" | "white";

/** Lockup aspect ratio (width / height) of the trimmed brand artwork. */
const RATIO = 1151 / 315;

export function Logo({
  variant = "on-dark",
  height = 28,
  className = "",
  priority = false,
}: {
  variant?: Variant;
  height?: number;
  className?: string;
  priority?: boolean;
}) {
  const large = height > 48;
  const src = variant === "on-dark" && large ? "/brand/lockup-on-dark-lg.webp" : `/brand/lockup-${variant}.webp`;
  return (
    <img
      src={src}
      alt="EximFlow"
      width={Math.round(height * RATIO)}
      height={height}
      className={`block h-auto select-none ${className}`}
      style={{ width: Math.round(height * RATIO) }}
      draggable={false}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src="/brand/mark.webp"
      alt=""
      aria-hidden
      width={Math.round(size * 1.5)}
      height={size}
      className={`block select-none ${className}`}
      draggable={false}
      decoding="async"
    />
  );
}

/**
 * Mark + live wordmark (Poppins 600, as in the lockup). Used where the name must read at small sizes
 * (the header): the PNG lockup keeps the wordmark small relative to the mark, live text stays crisp
 * and lets the name carry. `size` is the mark height in px; the wordmark scales with it.
 */
export function Wordmark({
  tone = "dark",
  size = 34,
  className = "",
}: {
  /** Background the logo sits on. */
  tone?: "dark" | "light";
  size?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-[0.3em] leading-none ${className}`} style={{ fontSize: size * 0.68 }}>
      <img
        src="/brand/mark.webp"
        alt=""
        aria-hidden
        width={Math.round(size * 1.5)}
        height={size}
        className="block h-[1.47em] w-auto select-none"
        draggable={false}
        decoding="async"
      />
      <span className="font-logo font-semibold tracking-[-0.02em]">
        <span className={tone === "dark" ? "text-white" : "text-ink"}>exim</span>
        <span className="text-gradient">flow</span>
      </span>
    </span>
  );
}
