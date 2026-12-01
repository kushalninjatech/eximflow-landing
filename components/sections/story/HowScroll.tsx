"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scroll engine for "How it works". Pinned desktop layout only (≥ 1200 × 680, motion allowed).
 * One passive scroll listener, attached only while the section is on screen, batched into rAF.
 * Writes `data-step` and `--b` (integer beat, 10 per step) on the root and `--p` (0–1) on the
 * rail; CSS in `how-css.ts` does the rest. No React state.
 */
export function HowScroll({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rail = el.querySelector<HTMLElement>("[data-rail]");
    const mq = matchMedia("(min-width:1200px) and (min-height:680px) and (prefers-reduced-motion:no-preference)");
    let raf = 0;
    let last = -1;

    const frame = () => {
      raf = 0;
      if (!mq.matches) return;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      // Starts while the stage slides in; ends a little before it unpins so the last state holds.
      const p = Math.min(1, Math.max(0, (vh * 0.35 - r.top) / (r.height - vh * 0.85)));
      const s = Math.min(2, Math.floor(p * 3));
      const b = s * 10 + Math.min(9, Math.floor((p * 3 - s) * 10));
      rail?.style.setProperty("--p", p.toFixed(4));
      if (b !== last) {
        last = b;
        el.dataset.step = String(s);
        el.style.setProperty("--b", String(b));
      }
    };
    const tick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        addEventListener("scroll", tick, { passive: true });
        tick();
      } else removeEventListener("scroll", tick);
    });
    io.observe(el);
    addEventListener("resize", tick);
    return () => {
      io.disconnect();
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} data-step="0" className={className}>
      {children}
    </div>
  );
}
