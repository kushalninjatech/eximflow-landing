import type { MetadataRoute } from "next";
import { legalDates, legalDocs, legalReady } from "@/content/legal";
import { site } from "@/content/site";

const base = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

type Route = {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** When the page's content last changed meaningfully (YYYY-MM-DD). Bump it with the copy, not on every deploy. */
  lastModified: string;
};

/** Last meaningful change to the marketing pages' copy. */
const marketingUpdated = "2026-12-05";

/** legalDates.updated is written for people ("5 December 2026"); the sitemap wants a date. */
function isoDate(human: string): string {
  const d = new Date(`${human} 00:00:00 UTC`);
  if (Number.isNaN(d.getTime())) throw new Error(`sitemap: cannot read the date "${human}"`);
  return d.toISOString().slice(0, 10);
}
const legalUpdated = isoDate(legalDates.updated);

/** Marketing pages. tests/e2e/pages.spec.ts walks this list plus every legal page. */
export const marketingRoutes: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: marketingUpdated },
  { path: "/security", priority: 0.7, changeFrequency: "monthly", lastModified: marketingUpdated },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly", lastModified: marketingUpdated },
];

/** The legal centre: listed only once every company fact is filled in (see `legalReady`). */
export const legalRoutes: Route[] = [
  { path: "/legal", priority: 0.4, changeFrequency: "monthly", lastModified: legalUpdated },
  ...legalDocs
    .filter((d) => d.href !== "/security")
    .map((d) => ({ path: d.href, priority: 0.3, changeFrequency: "yearly" as const, lastModified: legalUpdated })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = legalReady ? [...marketingRoutes, ...legalRoutes] : marketingRoutes;
  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: path === "/" ? base : `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
