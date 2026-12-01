"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Same query as the pinned layout in Handles.tsx. Below it (or with reduced motion) the route is a static vertical list. */
const PINNED = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/**
 * Drives the pinned horizontal voyage in "What it handles". One passive scroll listener + rAF writes
 * `--p` (0–1 progress through the section) on the root; everything else is CSS. Layout is measured
 * only on resize: `--dist` (px the track travels) and `--a` (progress at which the route line starts filling).
 */
export function VoyageScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const track = root?.querySelector<HTMLElement>("[data-voy-track]");
    const route = root?.querySelector<HTMLElement>("[data-voy-route]");
    if (!root || !track || !route) return;
    const mq = window.matchMedia(PINNED);
    let raf = 0;
    let active = false;

    const frame = () => {
      raf = 0;
      const r = root.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0;
      root.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const measure = () => {
      const vw = root.clientWidth;
      const dist = Math.max(1, track.scrollWidth - vw);
      // Route start in track coordinates (both rects share the current transform, so it cancels out).
      const start = route.getBoundingClientRect().left - track.getBoundingClientRect().left;
      // The line starts filling when its first stop reaches ~28% of the viewport.
      const a = Math.min(0.85, Math.max(0, (start - vw * 0.28) / dist));
      root.style.setProperty("--dist", String(Math.round(dist)));
      root.style.setProperty("--a", a.toFixed(4));
      onScroll();
    };
    const ro = new ResizeObserver(measure);

    const sync = () => {
      if (mq.matches === active) return;
      active = mq.matches;
      if (active) {
        root.dataset.voy = "on";
        ro.observe(root);
        ro.observe(track);
        window.addEventListener("scroll", onScroll, { passive: true });
        measure();
      } else {
        delete root.dataset.voy;
        ro.disconnect();
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
        raf = 0;
        root.style.removeProperty("--p");
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
