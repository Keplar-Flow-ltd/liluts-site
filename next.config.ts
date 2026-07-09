import type { NextConfig } from "next";

/**
 * Next.js configuration for the liluts landing page.
 *
 * The site is a statically-rendered marketing page: no images domain allow-list,
 * no rewrites, no experimental flags. Strict mode keeps contributor code honest.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
