import type { Config } from "tailwindcss";

/**
 * Tailwind CSS 4 configuration.
 *
 * v4 is configured CSS-first via the `@theme` block in `app/globals.css`, which
 * defines the Honeycomb Dark palette, the UN SDG colors and the font tokens.
 * This file is kept for explicit content-path discovery (belt and suspenders).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
};

export default config;
