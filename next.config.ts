import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (user site, so no basePath).
 * Cache Components and Partial Prefetching are not supported with
 * `output: "export"`, so they stay off.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
