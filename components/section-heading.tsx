import { HexMark } from "@/components/hex-mark";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  /** Mono eyebrow, e.g. "The catalog". */
  eyebrow: string;
  /** The display heading. */
  title: string;
  /** Optional supporting sentence. */
  description?: string;
  /** Left (default) or centered. */
  align?: "left" | "center";
  /** Extra classes on the wrapper. */
  className?: string;
}

/**
 * A reusable section heading: a hex-led mono eyebrow, a display
 * title, and an optional muted description. Keeps the rhythm of
 * every section identical so the page reads as one document.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-electric",
          centered && "justify-center",
        )}
      >
        <HexMark className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
