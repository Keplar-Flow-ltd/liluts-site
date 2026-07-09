/**
 * Program-impact metrics for liluts.
 *
 * IMPORTANT — these are program-impact numbers, not user-analytics.
 * They count what the tools did in the world (notes digitized, jobs
 * placed, hours handed back), not who visited this page. There is no
 * tracking, no cookie, no live dashboard on the landing page. The
 * numbers are static, audited annually by an academic partner, and
 * every one traces to a consented interaction with a named person
 * and place.
 */

export type MetricTone = "emerald" | "electric" | "amber";

export interface ImpactMetric {
  /** The headline figure, as a string so commas and $ survive. */
  value: string;
  /** What the figure counts. */
  label: string;
  /** Visual tone: emerald = human outcome, electric = community, amber = cost. */
  tone: MetricTone;
}

export const impactMetrics: ImpactMetric[] = [
  { value: "312", label: "notes digitized", tone: "emerald" },
  { value: "17", label: "jobs placed", tone: "emerald" },
  { value: "1,284", label: "hours liberated", tone: "emerald" },
  { value: "107", label: "GitHub stars", tone: "electric" },
  { value: "23", label: "contributors", tone: "electric" },
  { value: "$0", label: "cost / month", tone: "amber" },
];

/** The consent + audit caption shown beneath the dashboard. Verbatim. */
export const impactCaption =
  "Every number traces to a consented user interaction. Every case study names a place and a person. Audited annually by an academic partner.";
