/**
 * Site-wide constants for liluts.
 *
 * Every external link lives here so the brand has one source of truth.
 * Values fall back to canonical URLs so the page builds with zero
 * environment configuration. No analytics, no tracking — these are
 * just the doors out of the landing page.
 */
export const site = {
  /** Canonical site URL, used for metadata. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://liluts.xyz",
  /** Discord invite. Powers every "Join the Discord" CTA. */
  discord: process.env.DISCORD_INVITE_URL || "https://discord.gg/Zm5BCP6xFv",
  /** GitHub org: Keplar Flow Limited's open-source home. */
  github: "https://github.com/Keplar-Flow-ltd",
  /** Twitter / X handle: @lilutshq. */
  twitter: "https://twitter.com/lilutshq",
  /** Where RFCs are argued in the open. */
  discussions: "https://github.com/Keplar-Flow-ltd/discussions",
  /** The parent company behind the Decent Work Initiative. */
  keplarFlow: "https://keplarflow.com",
  /** Where the manifesto and impact deep-dives get written. */
  email: "hello@liluts.xyz",
} as const;

/** Brand tagline — used by the footer and as a fallback subtitle. */
export const tagline = "Little, useful things.";

/** The SDGs liluts tethers its work to. */
export const sdgSet = [1, 4, 8, 9] as const;
