"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";
import { addTicker } from "@/lib/ticker";

/**
 * Lenis smooth scroll on pointer devices only. Touch keeps native scroll (no scroll-jacking feel),
 * and reduced-motion users get native scroll everywhere. Lenis is imported after hydration (it isn't
 * needed for first paint) and runs first on the shared ticker, so the film engine always draws
 * against this frame's scroll position.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    if (reduce.matches || coarse.matches) return;

    let cancelled = false;
    let cleanup = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: { offset: -72 }, autoRaf: false });
      setLenis(lenis);
      const stop = addTicker((t) => lenis.raf(t), 0);
      cleanup = () => {
        stop();
        lenis.destroy();
        setLenis(null);
      };
    });
    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
  return null;
}
