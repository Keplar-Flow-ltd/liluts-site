/**
 * Tool catalog data.
 *
 * Each tool is a self-contained record: what it does, how it's used,
 * what it costs (always $0/month), which UN SDG it answers, and the
 * metadata (usefulness, use type, tech stack) that lets a future
 * index surface it. The shape is deliberately over-specified — the
 * landing page only renders a slice, but the rest is there for the
 * day the catalog becomes a real database.
 */

/** UN Sustainable Development Goals liluts tethers work to. */
export type SdgId = 1 | 4 | 8 | 9;

/** How a builder consumes the tool. */
export type UseType = "CLI" | "PWA" | "library" | "pipeline";

/** Lifecycle of a tool. RFCs ship in the open before they ship code. */
export type ToolStatus = "stable" | "beta" | "rfc";

export interface Tool {
  /** URL-safe slug, matches the repo name. */
  slug: string;
  /** Human name, e.g. "liluts-scribe". */
  name: string;
  /** One-line promise. Builder-poet, not B2B SaaS. */
  tagline: string;
  /** Full HTTPS repo URL. */
  repo: string;
  /** SPDX license identifier. */
  license: string;
  /** Primary implementation language. */
  language: string;
  /** Approximate lines of code. "~200" is the house target. */
  loc: number;
  /** The model that powers it, if any. Frugal by design. */
  model?: string;
  /** SDGs this tool answers. */
  sdg: SdgId[];
  /** Lifecycle stage. */
  status: ToolStatus;
  /** Semver, or "RFC" while still on paper. */
  version: string;
  /** Shell command a stranger types first. */
  install: string;
  /** The frugal claim — what it costs to run. */
  frugalClaim: string;
  /** The world the tool is meant for. */
  impactTarget: string;
  /** What has actually happened, with a place or a person. */
  impactCurrent: string;
  /** Who built it. */
  builtBy: string;
  /** The problem it solves, plainly. */
  usefulness: string;
  /** How a builder consumes it. */
  useType: UseType;
  /** The stack, as chips. */
  techStack: string[];
  /** The one sentence that earns the tool the right to exist. */
  whyItMatters: string;
}

export const tools: Tool[] = [
  {
    slug: "liluts-scribe",
    name: "liluts-scribe",
    tagline: "Snap a photo of handwriting, get clean Markdown back.",
    repo: "https://github.com/Keplar-Flow-ltd/liluts-scribe",
    license: "MIT",
    language: "TypeScript",
    loc: 1200,
    model: "Gemini 2.5 Flash",
    sdg: [4, 9],
    status: "stable",
    version: "v1.0.0",
    install: "npx liluts-scribe",
    frugalClaim: "$0 / month to run",
    impactTarget: "Digitize handwritten notes for students without scanners",
    impactCurrent: "312 notes digitized in Lagos",
    builtBy: "liluts core",
    usefulness:
      "Turns a phone camera into a Markdown converter for handwritten notes — no scanner, no subscription, no cloud lock-in.",
    useType: "CLI",
    techStack: ["TypeScript", "Gemini 2.5 Flash", "Sharp", "Node 20"],
    whyItMatters: "A student without a scanner can still keep digital notes.",
  },
  {
    slug: "liluts-flight-assistant",
    name: "liluts-flight-assistant",
    tagline:
      "Book the cheapest flight with a 1.2B model that fits in your pocket.",
    repo: "https://github.com/Keplar-Flow-ltd/liluts-flight-assistant",
    license: "MIT",
    language: "Python",
    loc: 600,
    model: "1.2B parameter LLM (on-device)",
    sdg: [9, 8],
    status: "beta",
    version: "v0.2.0",
    install: "pip install liluts-flight-assistant",
    frugalClaim: "$0 / month, runs on a Raspberry Pi",
    impactTarget: "Affordable trip planning on edge hardware",
    impactCurrent: "23 forks · 84 stars · 3 university refs",
    builtBy: "liluts core",
    usefulness:
      "Finds the cheapest flight using a small on-device model — no cloud round-trip, no per-query bill.",
    useType: "CLI",
    techStack: ["Python", "1.2B LLM", "ONNX Runtime", "Raspberry Pi"],
    whyItMatters: "Proves frugal AI works on $35 hardware.",
  },
  {
    slug: "get-me-a-job",
    name: "get-me-a-job",
    tagline:
      "AI job-search pipeline that got a Berkeley Haas MBA hired. Now MIT-licensed.",
    repo: "https://github.com/Keplar-Flow-ltd/haas-job-plugins",
    license: "MIT",
    language: "TypeScript",
    loc: 2400,
    model: "LLM pipeline",
    sdg: [8, 1],
    status: "stable",
    version: "v1.0.0",
    install: "npx get-me-a-job",
    frugalClaim: "$0 / month per run",
    impactTarget: "Cut weeks off a job search",
    impactCurrent: "17 placements in 90 days",
    builtBy: "liluts core + a Haas contributor",
    usefulness:
      "End-to-end job-search pipeline: find roles, tailor résumés, apply, and track — automated, auditable, yours.",
    useType: "pipeline",
    techStack: ["TypeScript", "LLM pipeline", "Playwright", "SQLite"],
    whyItMatters: "Decent work, made cheaper to reach.",
  },
  {
    slug: "liluts-form",
    name: "liluts-form",
    tagline: "A 200-line forms backend that costs $0/month.",
    repo: "https://github.com/Keplar-Flow-ltd/liluts-form",
    license: "MIT (proposed)",
    language: "TypeScript",
    loc: 200,
    sdg: [9],
    status: "rfc",
    version: "RFC",
    install: "RFC stage — see the draft",
    frugalClaim: "$0 / month target",
    impactTarget: "Free forms for indie sites",
    impactCurrent: "RFC open for comment",
    builtBy: "liluts RFC group",
    usefulness:
      "Drop-in form-submission endpoint with no backend bill. The contact form shouldn't cost more than the site.",
    useType: "library",
    techStack: ["TypeScript", "Edge runtime", "RFC draft"],
    whyItMatters: "The contact form shouldn't cost more than the site.",
  },
];
