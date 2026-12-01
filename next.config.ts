import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // Frame folders are content-hashed by scripts/frames.mjs, so they never change in place.
      { source: "/frames/:hash/:path*", headers: immutable },
      { source: "/posters/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
