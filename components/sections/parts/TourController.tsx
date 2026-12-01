"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Behaviour for the product tour tablist (markup is server-rendered with tab 0 selected).
 * Click or arrow keys / Home / End select a tab (automatic activation, roving tabindex).
 * Writes `aria-selected`, `tabIndex`, panel `inert` and `data-on` directly: no React state.
 */
export function TourController({ className = "", children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const tabs = Array.from(root.querySelectorAll<HTMLElement>("[role=tab]"));

    const select = (i: number, focus: boolean) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
        if (!panel) return;
        panel.inert = !on;
        panel.toggleAttribute("data-on", on);
      });
      if (focus) tabs[i].focus();
      tabs[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    };

    const onClick = (e: MouseEvent) => {
      const i = tabs.indexOf((e.target as Element).closest<HTMLElement>("[role=tab]")!);
      if (i >= 0) select(i, false);
    };
    const onKey = (e: KeyboardEvent) => {
      const i = tabs.indexOf(e.target as HTMLElement);
      if (i < 0) return;
      const n = tabs.length;
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault();
      select(j % n, true);
    };

    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
