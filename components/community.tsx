import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

type LadderTone = "muted" | "electric" | "amber";

interface LadderStep {
  role: string;
  desc: string;
  tone: LadderTone;
}

/** The contributor ladder — five rungs from reader to steward. */
const ladder: LadderStep[] = [
  { role: "Visitor", desc: "Reads the repos, runs the tools.", tone: "muted" },
  { role: "Verified", desc: "Signed the contributor pact.", tone: "electric" },
  {
    role: "Contributor",
    desc: "Merged a little, useful thing.",
    tone: "electric",
  },
  { role: "Maintainer", desc: "Owns a tool's release.", tone: "electric" },
  { role: "Council", desc: "Stewards the SDG tagging.", tone: "amber" },
];

/** Tone → hex-node gradient + label color. */
const nodeTone: Record<LadderTone, { node: string; label: string }> = {
  muted: {
    node: "from-white/10 to-white/5 text-muted",
    label: "text-muted",
  },
  electric: {
    node: "from-electric/30 to-electric/10 text-electric",
    label: "text-ink",
  },
  amber: {
    node: "from-amber/30 to-amber/10 text-amber",
    label: "text-ink",
  },
};

interface Ritual {
  cadence: "Monthly" | "Quarterly";
  name: string;
  desc: string;
}

/** The three community rituals that keep the work tethered. */
const rituals: Ritual[] = [
  {
    cadence: "Monthly",
    name: "Build-Along",
    desc: "We ship one little thing, together, on a Saturday. Bring a repo, leave with a merged PR.",
  },
  {
    cadence: "Quarterly",
    name: "Impact Deep-Dive",
    desc: "We trace the numbers back to a person and a place. No aggregate ships without a story behind it.",
  },
  {
    cadence: "Quarterly",
    name: "Local Meetup",
    desc: "Abuja, Lagos, and a rotating remote table. Screens optional, nametags encouraged.",
  },
];

/** Flat-top hexagon clip-path, reused for ladder nodes. */
const HEX_CLIP = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

/**
 * Community — the contributor ladder and the three rituals.
 *
 * The ladder is a single static visualization (Visitor → Council):
 * five hex nodes, the last one amber, connected by a gradient rail.
 * There is deliberately NO contribution graph, NO leaderboard, NO
 * contributor-count-over-time chart — those are deferred to a later
 * iteration. The "23 contributors" figure lives once, on the impact
 * dashboard, and that is enough.
 *
 * The rituals are three cards: the cadence as a mono chip, the name
 * as a display heading, the description in plain English. The
 * section closes with a Discord CTA: "Builders, not spectators."
 */
export function Community() {
  return (
    <section id="community" className="border-t border-line/60 bg-night">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Community"
          title="Five rungs, three rituals"
          description="A ladder anyone can climb, and a small calendar that keeps the work tethered to the people doing it."
        />

        {/* Ladder. */}
        <ol className="relative mt-12 grid gap-8 sm:grid-cols-3 lg:grid-cols-5">
          {ladder.map((step, i) => {
            const tone = nodeTone[step.tone];
            return (
              <li
                key={step.role}
                className="relative flex flex-col items-center text-center"
              >
                <div
                  className={cn(
                    "flex h-16 w-[72px] items-center justify-center bg-gradient-to-br font-mono text-sm font-semibold",
                    tone.node,
                  )}
                  style={{ clipPath: HEX_CLIP }}
                  aria-hidden="true"
                >
                  {i + 1}
                </div>
                <div className={cn("mt-3 font-display text-sm font-semibold", tone.label)}>
                  {step.role}
                </div>
                <div className="mt-1 text-xs text-muted">{step.desc}</div>
              </li>
            );
          })}
        </ol>

        {/* Rituals. */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {rituals.map((ritual) => (
            <div
              key={ritual.name}
              className="rounded-2xl border border-line bg-surface/50 p-6 transition-colors hover:border-electric/30"
            >
              <span className="inline-flex items-center rounded-full border border-line bg-night/60 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-electric">
                {ritual.cadence}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                {ritual.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {ritual.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Discord CTA band. */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-electric/30 bg-gradient-to-br from-electric/10 via-surface/40 to-transparent p-8 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-ink">
                Builders, not spectators.
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                The Discord is where RFCs get argued, tools get tested, and
                a student in Lagos can ping a maintainer at 2am.
              </p>
            </div>
            <a
              href={site.discord}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-lg bg-electric px-5 py-2.5 text-sm font-medium text-white",
                "shadow-[0_0_28px_-8px_rgba(59,130,246,0.8)] transition-all",
                "hover:bg-electric/90 hover:shadow-[0_0_40px_-6px_rgba(59,130,246,1)]",
              )}
            >
              Join the Discord
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
