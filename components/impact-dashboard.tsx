import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { impactCaption, impactMetrics, type MetricTone } from "@/lib/impact";

/** Tone → text color, so each metric carries meaning by hue. */
const toneText: Record<MetricTone, string> = {
  emerald: "text-emerald",
  electric: "text-electric",
  amber: "text-amber",
};

/**
 * Impact dashboard — six program-impact figures, large and tabular.
 *
 * To be explicit: these are NOT user-analytics. liluts runs no
 * tracking and no cookies on this page. These numbers count what
 * the tools did in the world — notes digitized, jobs placed, hours
 * handed back — audited annually and traceable to a consented
 * interaction with a named person and place. They are static and
 * hand-curated until the internal impact-dashboard sprint ships
 * (separate, opt-in, never on the marketing surface).
 */
export function ImpactDashboard() {
  return (
    <section
      id="impact"
      className="relative border-t border-line/60 bg-surface/30"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Impact"
            title="What the little things did"
            description="Six numbers. Every one traces to a person and a place."
          />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-night/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-muted">
            program impact · not analytics
          </span>
        </div>

        {/* Metrics grid. */}
        <dl className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {impactMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-night/50 p-6 transition-colors hover:border-electric/30"
            >
              <dt className="text-sm text-muted">{metric.label}</dt>
              <dd
                className={cn(
                  "font-mono text-4xl font-semibold tabular-nums sm:text-5xl",
                  toneText[metric.tone],
                )}
              >
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Consent + audit caption. */}
        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted">
          {impactCaption}
        </p>
      </div>
    </section>
  );
}
