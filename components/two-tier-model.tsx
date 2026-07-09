import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** Flat-top hexagon clip-path, reused for the echo node. */
const HEX_CLIP = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

interface Tier {
  /** Display name. */
  name: string;
  /** Sub-label. */
  sub: string;
  /** What this tier builds. */
  desc: string;
  /** A single tag chip. */
  tag: string;
  /** Accent: amber for the enterprise layer, electric for the little layer. */
  accent: "amber" | "electric";
  /** Outbound link. */
  href: string;
}

/** The two tiers. Order matters: enterprise first, liluts second. */
const tiers: Tier[] = [
  {
    name: "Keplar Flow Limited",
    sub: "The enterprise layer · Industry 5.0",
    desc: "Builds the systems where budgets, SLAs and audits live. The Decent Work Initiative is at the core of everything it ships.",
    tag: "paid · enterprise",
    accent: "amber",
    href: site.keplarFlow,
  },
  {
    name: "liluts",
    sub: "The little layer · MIT-licensed",
    desc: "Builds the micro-tools that prove, in public, that frugal AI gives back human time. 200 lines, $0/month, yours truly.",
    tag: "open · $0/month",
    accent: "electric",
    href: site.github,
  },
];

/**
 * Two-tier model — Keplar Flow ↔ liluts.
 *
 * One company, two layers. Keplar Flow builds where budgets are;
 * liluts builds where need is. The relationship between them is an
 * echo, not a transaction: reputation flows up, never revenue. The
 * visual is two cards flanking a hex "echo" node, with the
 * canonical line set in amber beneath.
 */
export function TwoTierModel() {
  const [enterprise, liluts] = tiers;
  return (
    <section id="model" className="border-t border-line/60 bg-surface/30">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Two tiers, one ethos"
          title="The little layer and the enterprise layer"
          description="liluts is the public-facing echo of Keplar Flow Limited's Decent Work Initiative. One builds where budgets are. The other builds where need is."
        />

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <TierCard tier={enterprise} />
          {/* Echo node — sits between the two tiers on large screens. */}
          <div className="flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div
                className="flex h-16 w-[72px] items-center justify-center bg-gradient-to-br from-amber/25 to-electric/10 text-lg text-amber"
                style={{ clipPath: HEX_CLIP }}
                aria-hidden="true"
              >
                ↻
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wide text-muted">
                echo
              </span>
            </div>
          </div>
          <TierCard tier={liluts} />
        </div>

        <p className="mt-8 text-center font-mono text-sm text-amber">
          The echo is reputational, not transactional.
        </p>
      </div>
    </section>
  );
}

/** A single tier card. */
function TierCard({ tier }: { tier: Tier }) {
  return (
    <a
      href={tier.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex flex-col rounded-2xl border border-line bg-night/50 p-7 transition-all",
        "hover:-translate-y-1 hover:border-electric/40",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold text-ink">
          {tier.name}
        </h3>
        <span
          className={cn(
            "font-mono text-[11px] uppercase tracking-wide",
            tier.accent === "amber" ? "text-amber" : "text-electric",
          )}
        >
          {tier.tag}
        </span>
      </div>
      <p className="mt-1 font-mono text-xs text-muted">{tier.sub}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
        {tier.desc}
      </p>
      <span className="mt-5 inline-flex items-center gap-1 text-xs text-muted transition-colors group-hover:text-electric">
        visit
        <span aria-hidden="true">↗</span>
      </span>
    </a>
  );
}
