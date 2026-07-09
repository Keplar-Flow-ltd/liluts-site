import { HexMark } from "@/components/hex-mark";
import { SectionHeading } from "@/components/section-heading";

/**
 * Manifesto — the canonical liluts statement, verbatim.
 *
 * The copy is the contract; nothing here is paraphrased. A few
 * phrases are tinted (electric / amber) to carry the eye, but the
 * words are unchanged. The section is set as a single readable
 * column with an amber accent rail, so it reads like a pinned
 * document rather than marketing prose.
 *
 * Voice: builder-poet. Ship over sermon. Small over scaling.
 */
export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative border-t border-line/60 bg-night"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="Manifesto"
          title="Why we build little things"
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[auto_1fr]">
          {/* Amber accent rail with a hex seed. */}
          <div className="hidden lg:block">
            <div className="sticky top-24 flex flex-col items-center gap-3">
              <HexMark className="h-8 w-8 text-amber" />
              <div className="h-40 w-px bg-gradient-to-b from-amber/60 to-transparent" />
            </div>
          </div>

          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-ink/85">
            <p>
              The most powerful systems are not the biggest. They are the
              ones that disappear into your day and hand you back an hour
              you didn&apos;t have.
            </p>

            <p>
              liluts is an open-source community building those small
              things. We don&apos;t ship platforms. We ship tools —{" "}
              <span className="text-electric">
                200 lines of code
              </span>{" "}
              that save someone{" "}
              <span className="text-amber">200 hours</span>. We ship them
              in the open, with a license that says{" "}
              <span className="italic text-electric">yours, truly</span>,
              and we tag every one of them to a Sustainable Development
              Goal so the work stays tethered to the world it&apos;s
              meant to serve.
            </p>

            <p>
              We are the public-facing echo of Keplar Flow Limited&apos;s
              Decent Work Initiative — an Industry 5.0 company that
              believes technology should liberate humans, not replace
              them. Where Keplar Flow builds the enterprise layer, liluts
              builds the little layer: micro-tools that prove, in public,
              that frugal AI can give back human time at scale.
            </p>

            <p>
              A human is an advanced machine, and its source code is open
              source. So is ours. Come build a{" "}
              <span className="text-electric">little, useful thing</span>{" "}
              with us.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
