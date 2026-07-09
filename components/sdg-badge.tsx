import { cn } from "@/lib/utils";
import type { SdgId } from "@/lib/tools";

/**
 * UN Sustainable Development Goal metadata, keyed by id.
 * `color` is the official UN brand color for each goal so the
 * badges are recognizable to anyone who has seen the SDG wheel.
 */
const SDG: Record<
  SdgId,
  { name: string; short: string; color: string }
> = {
  1: { name: "No Poverty", short: "Poverty", color: "#E5243B" },
  4: { name: "Quality Education", short: "Education", color: "#C5192D" },
  8: { name: "Decent Work & Economic Growth", short: "Decent Work", color: "#A21942" },
  9: {
    name: "Industry, Innovation & Infrastructure",
    short: "Industry & Innovation",
    color: "#FD6925",
  },
};

export interface SdgBadgeProps {
  /** Which SDG to render. */
  sdg: SdgId;
  /** Optional extra classes. */
  className?: string;
}

/**
 * A compact SDG tag in the official UN style: a colored number chip
 * fused to a dark label. The number is the goal id; the label is the
 * short goal name. Decorated with a `title` for the full name on
 * hover and a screen-reader-friendly `aria-label`.
 */
export function SdgBadge({ sdg, className }: SdgBadgeProps) {
  const meta = SDG[sdg];
  return (
    <span
      className={cn(
        "inline-flex items-stretch overflow-hidden rounded-md border border-white/10 font-mono text-[11px] leading-none",
        className,
      )}
      title={`UN SDG ${sdg} — ${meta.name}`}
      aria-label={`UN Sustainable Development Goal ${sdg}: ${meta.name}`}
    >
      <span
        className="flex h-5 items-center justify-center px-1.5 font-semibold text-white"
        style={{ backgroundColor: meta.color }}
      >
        {sdg}
      </span>
      <span className="flex h-5 items-center bg-surface-2 px-1.5 text-muted">
        {meta.short}
      </span>
    </span>
  );
}
