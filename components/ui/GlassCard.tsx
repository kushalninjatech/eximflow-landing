import type { HTMLAttributes, ReactNode } from "react";

/** Navy 55% glass with a 1px white/10 border; falls back to solid navy without backdrop-filter. */
export function GlassCard({
  accent,
  className = "",
  children,
  ...rest
}: { accent?: "coral" | "cyan"; children: ReactNode } & HTMLAttributes<HTMLDivElement>) {
  const ring =
    accent === "coral"
      ? "border-coral/70! shadow-[0_0_0_1px_rgb(249_125_91/0.25),0_18px_50px_-20px_rgb(249_125_91/0.45)]"
      : accent === "cyan"
        ? "border-cyan/50! shadow-[0_18px_50px_-20px_rgb(10_210_238/0.45)]"
        : "shadow-[0_18px_50px_-24px_rgb(0_0_0/0.6)]";
  return (
    <div className={`glass rounded-card p-4 text-white ${ring} ${className}`} {...rest}>
      {children}
    </div>
  );
}
