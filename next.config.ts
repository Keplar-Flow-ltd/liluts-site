import type { NextConfig } from "next";

/**
 * Next.js configuration for the liluts landing page.
 *
 * The site is a statically-rendered marketing page: no images domain allow-list,
 * no experimental flags. Strict mode keeps contributor code honest.
 * redirects(): pretty URL for the Box Question page (static file in public/).
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/boxers", destination: "/boxers.html", permanent: false }];
  },
};

export default nextConfig;
