import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The project lives in an iCloud-synced folder. iCloud skips anything ending in ".nosync",
  // which keeps it from creating "file 2" conflict copies that corrupt the Turbopack cache.
  // Vercel only looks for the default ".next", so builds there keep it.
  distDir: process.env.VERCEL ? ".next" : ".next.nosync",
};

export default nextConfig;
