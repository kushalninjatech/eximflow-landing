/**
 * Privacy-friendly analytics. Events go to Plausible when its script is loaded
 * (NEXT_PUBLIC_PLAUSIBLE_DOMAIN set); otherwise they are dropped (and logged in dev).
 */
export type AnalyticsEvent =
  | "film_chapter"
  | "skip_film"
  | "cta_click"
  | "form_start"
  | "form_submit"
  | "pricing_toggle";

export type AnalyticsProps = Record<string, string | number | boolean>;

type Plausible = (event: string, options?: { props?: AnalyticsProps }) => void;

declare global {
  interface Window {
    plausible?: Plausible & { q?: unknown[] };
  }
}

export function track(event: AnalyticsEvent, props?: AnalyticsProps): void {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, props ?? {});
  }
  window.plausible?.(event, props ? { props } : undefined);
}
