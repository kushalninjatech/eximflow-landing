import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const base = (process.env.NEXT_PUBLIC_SITE_URL || site.url).replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  // Vercel preview deployments stay out of search results.
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv && vercelEnv !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
