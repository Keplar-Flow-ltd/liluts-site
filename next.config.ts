import type { NextConfig } from "next";

/**
 * Next.js configuration for the liluts landing page.
 *
 * Hosting: Cloudflare Pages (free tier) as a static export — `next build`
 * emits `out/`. The Box Question bridge lives in functions/api/boxer.ts
 * (Pages Function); redirects use public/_redirects (Pages-native), because
 * redirects() is unsupported under output: "export".
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
