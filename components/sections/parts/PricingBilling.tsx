"use client";

import { useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";

/**
 * Monthly / annual switch. Both prices are server-rendered; this only flips `data-annual`
 * on the wrapper so CSS shows the right one. The only client JS in the pricing section.
 */
export function PricingBilling({
  labels,
  children,
}: {
  labels: { monthly: string; annual: string; label: string; saving: string };
  children: ReactNode;
}) {
  const [annual, setAnnual] = useState(false);
  const set = (next: boolean) => {
    if (next === annual) return;
    setAnnual(next);
    track("pricing_toggle", { annual: next });
  };
  return (
    <div className="group/pricing" data-annual={annual ? "true" : "false"}>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3">
        <button
          type="button"
          onClick={() => set(false)}
          className={`rounded-full px-1 text-[0.9375rem] font-medium transition-colors ${annual ? "text-muted hover:text-ink" : "text-ink"}`}
        >
          {labels.monthly}
        </button>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label={labels.label}
          onClick={() => set(!annual)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ease-out-expo ${
            annual ? "bg-action" : "bg-[#c9cbd0]"
          }`}
        >
          <span
            aria-hidden
            className={`absolute left-1 top-1 size-5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform duration-300 ease-out-expo ${
              annual ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <button
          type="button"
          onClick={() => set(true)}
          className={`rounded-full px-1 text-[0.9375rem] font-medium transition-colors ${annual ? "text-ink" : "text-muted hover:text-ink"}`}
        >
          {labels.annual}
        </button>
        <span className="rounded-full bg-[#e7f6ee] px-2.5 py-1 font-mono text-[0.71875rem] text-[#0f6b43]">{labels.saving}</span>
      </div>
      <p className="sr-only" aria-live="polite">
        {annual ? labels.annual : labels.monthly}
      </p>
      {children}
    </div>
  );
}
