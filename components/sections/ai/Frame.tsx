import type { ReactNode } from "react";

/**
 * The dark browser window that holds a light product screen (real screenshot or HTML rendition),
 * the same chrome as the product tour. Below it, a quiet "Sample data" note: EximFlow is pre-launch
 * and every figure on these screens is synthetic.
 */
export function Frame({
  children,
  url,
  note,
  label,
  className = "",
  bodyClassName = "",
}: {
  children: ReactNode;
  /** Shown in the address bar (decorative). */
  url?: string;
  /** The sample-data note under the window. */
  note?: string;
  /** Screen-reader description of a rendition (screenshots carry their own alt text). */
  label?: string;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="overflow-hidden rounded-card border border-white/10 bg-navy-deep shadow-[0_0_0_1px_rgb(10_210_238/0.05),0_60px_140px_-50px_rgb(0_0_0/0.95),0_0_100px_-40px_rgb(10_210_238/0.3)]">
        <div aria-hidden className="relative flex h-9 items-center gap-1.5 border-b border-white/8 bg-navy-ink/40 px-4 sm:h-10">
          <span className="size-2.5 rounded-full bg-white/14" />
          <span className="size-2.5 rounded-full bg-white/14" />
          <span className="size-2.5 rounded-full bg-white/14" />
          {url && (
            <span className="absolute left-1/2 hidden -translate-x-1/2 rounded-md bg-white/[0.05] px-3 py-0.5 text-[0.75rem] text-white/60 sm:block">
              {url}
            </span>
          )}
        </div>
        <div className={bodyClassName}>{children}</div>
      </div>
      {(note || label) && (
        <figcaption className="mt-3 flex items-center justify-end gap-2 text-[0.8125rem] text-white/60">
          {label && <span className="sr-only">{label}. </span>}
          {note && (
            <>
              <span aria-hidden className="size-1 rounded-full bg-white/40" />
              {note}
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}
