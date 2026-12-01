"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Watches the tour captions (`[data-tour-step]`) and marks the one crossing the middle of the
 * viewport as current. It writes `data-current` straight onto the caption, the matching pane,
 * sidebar item and hotspots inside `[data-tour-frame]`: no React state, no re-render.
 */
export function TourController({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-tour-step]"));
    const frame = root.querySelector<HTMLElement>("[data-tour-frame]");
    let current = -1;

    const setCurrent = (i: number) => {
      if (i === current) return;
      current = i;
      const targets = [
        ...steps,
        ...(frame ? Array.from(frame.querySelectorAll<HTMLElement>("[data-tour-pane],[data-tour-nav],[data-spot]")) : []),
      ];
      for (const el of targets) {
        if (Number(el.dataset.i) === i) el.setAttribute("data-current", "");
        else el.removeAttribute("data-current");
      }
      // Panes that are not shown must not be reachable by assistive tech or focus.
      frame?.querySelectorAll<HTMLElement>("[data-tour-pane]").forEach((p) => {
        p.inert = Number(p.dataset.i) !== i;
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    steps.forEach((s) => io.observe(s));
    setCurrent(0);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
