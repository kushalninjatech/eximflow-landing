import type { MetadataRoute } from "next";
import { legalDocs, legalReady } from "@/content/legal";
import { site } from "@/content/site";

const base = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

type Route = { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

/** Marketing pages. tests/e2e/pages.spec.ts walks this list plus every legal page. */
export const marketingRoutes: Route[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/security", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
];

/** The legal centre: listed only once every company fact is filled in (see `legalReady`). */
export const legalRoutes: Route[] = [
  { path: "/legal", priority: 0.4, changeFrequency: "monthly" },
  ...legalDocs
    .filter((d) => d.href !== "/security")
    .map((d) => ({ path: d.href, priority: 0.3, changeFrequency: "yearly" as const })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = legalReady ? [...marketingRoutes, ...legalRoutes] : marketingRoutes;
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: path === "/" ? base : `${base}${path}`,
    changeFrequency,
    priority,
  }));
}
