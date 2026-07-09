import { cn } from "@/lib/utils";

export interface HexMarkProps {
  /** Tailwind size classes, e.g. "h-7 w-7". Defaults to h-6 w-6. */
  className?: string;
}

/**
 * The liluts hex mark.
 *
 * A pointy-top hexagon (the useful container) with a smaller hexagon
 * nested inside (the little thing), and a single amber dot at the
 * center. The motif is the whole brand in one glyph: little inside
 * useful. Stroke and inner fill ride `currentColor`, so the mark
 * inherits electric blue by default and can be recolored with a
 * `text-*` utility.
 */
export function HexMark({ className }: HexMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("h-6 w-6", className)}
      fill="none"
      aria-hidden="true"
      role="presentation"
    >
      {/* Outer hexagon — the useful container. */}
      <path
        d="M16 1.5 28.5 8.75 V23.25 L16 30.5 3.5 23.25 V8.75 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Inner hexagon — the little thing. */}
      <path
        d="M16 10 22.5 13.75 V21.25 L16 25 9.5 21.25 V13.75 Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Amber seed at the center. */}
      <circle cx="16" cy="17.5" r="1.6" className="text-amber" fill="currentColor" />
    </svg>
  );
}
