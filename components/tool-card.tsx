import { SdgBadge } from "@/components/sdg-badge";
import { cn } from "@/lib/utils";
import type { Tool, ToolStatus } from "@/lib/tools";

/** Status chip styling per lifecycle stage. */
const statusStyles: Record<ToolStatus, string> = {
  stable: "text-emerald border-emerald/30 bg-emerald/10",
  beta: "text-amber border-amber/30 bg-amber/10",
  rfc: "text-muted border-line bg-surface-2",
};

/** Human label per lifecycle stage. */
const statusLabel: Record<ToolStatus, string> = {
  stable: "stable",
  beta: "beta",
  rfc: "RFC",
};

export interface ToolCardProps {
  /** The tool record to render. */
  tool: Tool;
}

/**
 * A single tool card — the atomic unit of the catalog.
 *
 * Self-contained: every card carries its own SDG tags, install
 * command, metadata grid (LOC, run cost, use type, language),
 * usefulness statement, "why it matters" line, tech-stack chips,
 * and an impact footer. The metadata fields (usefulness, useType,
 * techStack) are rendered explicitly so a future index can scrape
 * them off the DOM — and so a reader can size a tool up in three
 * seconds.
 *
 * Hover lifts the card into a soft electric glow. No client JS.
 */
export function ToolCard({ tool }: ToolCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6",
        "transition-all duration-300 hover:-translate-y-1 hover:border-electric/40",
        "hover:shadow-[0_0_48px_-16px_rgba(59,130,246,0.55)]",
      )}
    >
      {/* Header: name + version/status. */}
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
            {tool.name}
          </h3>
          {tool.model ? (
            <p className="mt-1 font-mono text-[11px] text-muted">
              powered by {tool.model}
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">
            {tool.version}
          </span>
          <span
            className={cn(
              "rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide",
              statusStyles[tool.status],
            )}
          >
            {statusLabel[tool.status]}
          </span>
        </div>
      </header>

      {/* Tagline. */}
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {tool.tagline}
      </p>

      {/* SDG tags. */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tool.sdg.map((id) => (
          <SdgBadge key={id} sdg={id} />
        ))}
      </div>

      {/* Install command. */}
      <div className="mt-4 flex items-center gap-2 overflow-x-auto rounded-lg border border-line bg-night/70 px-3 py-2">
        <span className="select-none font-mono text-xs text-muted">$</span>
        <code className="whitespace-nowrap font-mono text-xs text-ink/90">
          {tool.install}
        </code>
      </div>

      {/* Metadata grid. */}
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        <Meta label="Lines of code" value={`~${tool.loc.toLocaleString()}`} mono />
        <Meta label="Run cost" value="$0 / mo" mono />
        <Meta label="Use type" value={tool.useType} />
        <Meta label="Language" value={tool.language} />
      </dl>

      {/* Usefulness + why. */}
      <div className="mt-5 space-y-3 text-sm">
        <p>
          <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
            Usefulness
          </span>
          <span className="mt-1 block text-ink/85">{tool.usefulness}</span>
        </p>
        <p className="border-l-2 border-amber/50 pl-3 text-ink/80">
          {tool.whyItMatters}
        </p>
      </div>

      {/* Tech stack chips. */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tool.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Impact + repo footer. */}
      <footer className="mt-6 border-t border-line/60 pt-4">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-sm font-medium text-emerald tabular-nums">
            {tool.impactCurrent}
          </span>
          <span className="font-mono text-[11px] text-muted">
            {tool.frugalClaim}
          </span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-muted">
          target — {tool.impactTarget}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-muted">
            built by {tool.builtBy}
          </span>
          <a
            href={tool.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-muted transition-colors hover:text-electric"
          >
            repo
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </article>
  );
}

/** A small labeled value, used in the metadata grid. */
function Meta({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd
        className={cn(
          "mt-0.5 text-sm text-ink/90",
          mono && "font-mono tabular-nums",
        )}
      >
        {value}
      </dd>
    </div>
  );
}
