import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Discipline portraits are hosted on fal.media; let Next resize and compress
    // them (WebP, sized to the viewport) instead of shipping the originals.
    remotePatterns: [{ protocol: "https", hostname: "v3b.fal.media" }],
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
