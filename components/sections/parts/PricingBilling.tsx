"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/analytics";

/**
 * Monthly / annual switch for the rate sheet. Both prices are server-rendered; this only flips
 * `data-annual` on the closest `[data-pricing]` ancestor so CSS shows the right one.
 * The only client JS in the pricing section.
 */
export function PricingBilling({
  labels,
}: {
  labels: { monthly: string; annual: string; label: string; saving: string; legend: string };
}) {
  const [annual, setAnnual] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const set = (next: boolean) => {
    if (next === annual) return;
    setAnnual(next);
    const host = ref.current?.closest<HTMLElement>("[data-pricing]");
    if (host) host.dataset.annual = next ? "true" : "false";
    track("pricing_toggle", { annual: next });
  };
  const option = (on: boolean) =>
    `rounded-full px-0.5 text-[0.9375rem] font-medium transition-colors duration-200 ${on ? "text-ink" : "text-ink/75 hover:text-ink"}`;
  return (
    <div ref={ref}>
      <p className="text-[0.8125rem] text-ink/75">{labels.legend}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <button type="button" onClick={() => set(false)} className={option(!annual)}>
          {labels.monthly}
        </button>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label={labels.label}
          onClick={() => set(!annual)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ease-out-expo ${annual ? "bg-action" : "bg-ink/25"}`}
        >
          <span
            aria-hidden
            className={`absolute left-1 top-1 size-5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-transform duration-300 ease-out-expo ${
              annual ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <button type="button" onClick={() => set(true)} className={option(annual)}>
          {labels.annual}
        </button>
      </div>
      <p className="mt-3 text-[0.8125rem] text-ink/75">{labels.saving}</p>
      <p className="sr-only" aria-live="polite">
        {annual ? labels.annual : labels.monthly}
      </p>
    </div>
  );
}
