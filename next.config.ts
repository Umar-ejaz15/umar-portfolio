import type { NextConfig } from "next";

// Static files in public/ are fingerprint-free, so cache them for a month and
// refresh quietly in the background rather than marking them immutable.
const assetCache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2400, 2880],
    // optimised images are reused for a month instead of being re-encoded
    minimumCacheTTL: 2592000,
  },
  experimental: {
    // import only the pieces of these libraries a page actually uses
    optimizePackageImports: ["@react-three/drei", "motion", "gsap"],
  },
  async headers() {
    return [
      { source: "/tex/:path*", headers: assetCache },
      { source: "/projects/:path*", headers: assetCache },
      { source: "/events/:path*", headers: assetCache },
      { source: "/resume/:path*", headers: assetCache },
    ];
  },
};

export default nextConfig;
