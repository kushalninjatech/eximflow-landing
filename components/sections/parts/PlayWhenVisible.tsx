"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sets `data-play` on its element while it is on screen. CSS keyed on that attribute
 * runs the looping mock animations, so nothing animates off-screen and no React state changes.
 */
export function PlayWhenVisible({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.setAttribute("data-play", "");
        else el.removeAttribute("data-play");
      },
      { threshold: 0.15 },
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
