import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  output: "standalone",
  images: {
    // Only the widths the site actually uses (source photos are at most 2000px wide).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [96, 180, 256, 384],
    qualities: [75, 80, 85, 90],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: true },
      { source: "/:lang(en|ms)/our-work", destination: "/:lang/projects", permanent: true },
    ];
  },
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
