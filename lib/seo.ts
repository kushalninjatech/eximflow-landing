import type { Metadata } from "next";
import { site } from "@/content/site";

type PageMeta = {
  /** Page title without the brand; the root layout's template appends "· EximFlow". */
  title: string;
  description: string;
  /** Path of the page, e.g. "/security". Used for the canonical and og:url. */
  path: string;
  /** Use the title as-is (no "· EximFlow" suffix). For the home page. */
  absoluteTitle?: boolean;
};

/**
 * Metadata for one page: title, description, canonical, Open Graph and Twitter.
 *
 * Next.js replaces `openGraph` as a whole when a page sets it, and inherits the root's
 * otherwise, so a page without its own `openGraph` would share the home page's og:title
 * and og:url. Every page goes through this helper to get its own.
 * The OG image comes from app/opengraph-image.tsx and is added by Next.js.
 */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
