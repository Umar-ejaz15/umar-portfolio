import type { NextConfig } from "next";

// Static files in public/ keep their names when replaced, so cache them for a day and
// refresh quietly in the background rather than marking them immutable.
const assetCache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2400, 2880],
    // optimised images are reused for a day, so a replaced screenshot shows up quickly
    minimumCacheTTL: 86400,
  },
  experimental: {
    // import only the pieces of these libraries a page actually uses
    optimizePackageImports: ["@react-three/drei", "motion", "gsap"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "umerejaz.com" }],
        destination: "https://www.umerejaz.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/tex/:path*", headers: assetCache },
      { source: "/projects/:path*", headers: assetCache },
      { source: "/events/:path*", headers: assetCache },
      { source: "/resume/:path*", headers: assetCache },
    ];
  },
};

export default nextConfig;
