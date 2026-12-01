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
