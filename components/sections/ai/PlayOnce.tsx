"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A section's one moment, played once. While the element is still out of view it is armed
 * (`data-armed`: CSS shows the "before" state); the first time 35% of it is visible it gets
 * `data-play` and CSS animates to the end state. With reduced motion, without JS, or when it is
 * already on screen at load, nothing is armed and the end state simply stays.
 */
export function PlayOnce({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (first) {
          first = false;
          if (e.isIntersecting) return io.disconnect();
          el.dataset.armed = "";
        } else if (e.intersectionRatio >= 0.35) {
          el.dataset.play = "";
          io.disconnect();
        }
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
