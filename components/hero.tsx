import { HexMark } from "@/components/hex-mark";

const primaryCta =
  "inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_28px_-8px_rgba(59,130,246,0.8)] transition-all hover:bg-electric/90 hover:shadow-[0_0_40px_-6px_rgba(59,130,246,1)]";
const secondaryCta =
  "inline-flex items-center gap-2 rounded-lg border border-line bg-surface/50 px-5 py-2.5 text-sm font-medium text-ink transition-all hover:border-electric/50 hover:bg-surface";

/**
 * Hero — the front door of the community.
 *
 * The tagline is the whole pitch in three words: "Little, useful
 * things." The subhead does the one job a stranger needs — say what
 * liluts is, in plain English, with the license and the SDG tether
 * up front. Two CTAs split the intent: browse now, read the why
 * next. The founder's line closes as a quiet, mono caption — the
 * sentence the rest of the page is built to defend.
 *
 * Behind the type: the honeycomb pattern, an electric radial glow
 * at the crown, and a fade-to-night at the foot so the section
 * hands off cleanly to the manifesto.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-honeycomb">
      {/* Electric crown glow. */}
      <div className="pointer-events-none absolute inset-0 glow-electric" />
      {/* Fade into the night surface below. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:py-40">
        {/* Eyebrow pill. */}
        <div className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <HexMark className="h-3.5 w-3.5 text-electric" />
            open source · MIT · SDG 1·4·8·9
          </span>
        </div>

        {/* Tagline. */}
        <h1 className="mx-auto mt-8 max-w-4xl text-center font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          Little, <span className="text-electric">useful</span> things.
        </h1>

        {/* Subhead. */}
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-muted sm:text-xl">
          Open source that gives back human time. MIT-licensed
          micro-tools, each tagged to a UN Sustainable Development Goal.
        </p>

        {/* CTAs. */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#tools" className={primaryCta}>
            Browse the tools
            <span aria-hidden="true">↓</span>
          </a>
          <a href="#manifesto" className={secondaryCta}>
            Read the manifesto
          </a>
        </div>

        {/* Founder's line. */}
        <p className="mx-auto mt-12 flex max-w-xl items-center justify-center gap-2 text-center font-mono text-xs text-muted">
          <HexMark className="h-3.5 w-3.5 shrink-0 text-amber" />
          <span>
            “A human is an advanced machine, and its source code is open
            source.”
          </span>
        </p>
      </div>
    </section>
  );
}
