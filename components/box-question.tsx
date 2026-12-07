import { site } from "@/lib/site";

const cardBase =
  "relative flex flex-col rounded-2xl border bg-surface/60 p-6 sm:p-8";
const chip =
  "inline-flex w-fit items-center rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]";

/**
 * BoxQuestion — the community's front-door question, on the landing page.
 *
 * Every liluts member answers Newcomb's Paradox once, before the door
 * opens, and wears the answer as a faction tag at every rung of the
 * ladder. This section carries the short version of the ceremony: the
 * setup, both TL;DRs in full brand voice, and the claim-a-role CTAs.
 * The complete ritual — the Veritasium video, the seal, the Discord
 * stamp — lives at /boxers; the secondary CTA carries members who
 * arrived cold straight to the server.
 *
 * Identity, not rank: the tag confers no permissions and no standing.
 * Amber One-Boxers trust the forecast; cyan Two-Boxers take what's real.
 */
export function BoxQuestion() {
  return (
    <section id="box-question" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        {/* Eyebrow pill. */}
        <div className="flex justify-center">
          <span className={`${chip} border border-line bg-surface/60 text-muted`}>
            the box question · newcomb&rsquo;s paradox
          </span>
        </div>

        {/* Headline. */}
        <h2 className="mx-auto mt-8 max-w-3xl text-center font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
          One question before the door<span className="text-amber">.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-muted">
          A near-perfect predictor has studied how you decide. It put
          $1,000,000 in an opaque box only if it foresaw you taking that box
          alone — and $1,000 in a transparent one, either way. The boxes are
          sealed. You get one choice, and you wear it here forever: every
          member picks a side, at every rung of the ladder, from Visitor to
          Council.
        </p>

        {/* The two boxes. */}
        <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#2cc7f4]/45 bg-[#2cc7f4]/5 p-5 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Box A · transparent
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-[#2cc7f4]">
              $1,000
            </p>
            <p className="mt-1 text-sm text-muted">
              yours if you take it — you can see it
            </p>
          </div>
          <div className="rounded-xl border border-amber/45 bg-amber/5 p-5 text-center shadow-[inset_0_0_44px_rgba(245,158,11,0.08)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Box B · opaque
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-amber">
              $1,000,000?
            </p>
            <p className="mt-1 text-sm text-muted">
              full if it predicted one-box · empty if not
            </p>
          </div>
        </div>

        {/* The two factions. */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className={`${cardBase} border-amber/40`}>
            <span className={`${chip} border border-amber/50 text-amber`}>
              take box B only
            </span>
            <h3 className="mt-5 font-display text-3xl font-bold text-amber">
              One-Boxer
            </h3>
            <p className="font-display text-lg font-medium text-ink/90">
              Trust the forecast.
            </p>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/85">
              <li>The predictor saw you coming. If it predicted one-box, B holds the million.</li>
              <li>One-boxers almost always walk away millionaires — because what they <em>are</em> decided the box before they walked in.</li>
              <li>So be the kind of person good things are predicted of.</li>
            </ul>
            <p className="mt-5 border-t border-dashed border-line pt-4 text-sm text-muted">
              <span className="font-semibold text-ink/80">You, if:</span> you
              play long games. You&rsquo;d rather be reliably seen coming than
              grab the sure thousand. Legibility is a strategy.
            </p>
            <p className="mt-4 font-mono text-xs text-muted">
              walks away with <span className="font-display text-sm font-bold text-amber">~$1,000,000</span> — almost always
            </p>
          </div>

          <div className={`${cardBase} border-[#2cc7f4]/40`}>
            <span className={`${chip} border border-[#2cc7f4]/50 text-[#2cc7f4]`}>
              take both boxes
            </span>
            <h3 className="mt-5 font-display text-3xl font-bold text-[#2cc7f4]">
              Two-Boxer
            </h3>
            <p className="font-display text-lg font-medium text-ink/90">
              Take what&rsquo;s real.
            </p>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/85">
              <li>The prediction already happened. The money is already in the boxes — or it isn&rsquo;t.</li>
              <li>Whatever B holds, both boxes beat one. By exactly $1,000. In every possible world.</li>
              <li>That&rsquo;s not greed. That&rsquo;s arithmetic.</li>
            </ul>
            <p className="mt-5 border-t border-dashed border-line pt-4 text-sm text-muted">
              <span className="font-semibold text-ink/80">You, if:</span> you
              take guarantees. You decide with the world as it is, not as you
              wish the causality ran.
            </p>
            <p className="mt-4 font-mono text-xs text-muted">
              walks away with{" "}
              <span className="font-display text-sm font-bold text-[#2cc7f4]">≥ $1,000</span>{" "}
              — and $1,001,000 if the predictor slipped
            </p>
          </div>
        </div>

        {/* The mirror. */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-[15px] leading-relaxed text-muted">
          Both camps contain brilliant people. Each finds the other baffling.
          The split is roughly 50/50 — that&rsquo;s the point. This is not a
          test; it&rsquo;s a mirror.{" "}
          <span className="font-medium text-ink">
            There is no wrong answer. There is only your answer.
          </span>
        </p>

        {/* CTAs. */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/boxers"
            className="inline-flex items-center gap-2 rounded-lg bg-amber px-5 py-2.5 text-sm font-semibold text-[#231400] shadow-[0_0_28px_-8px_rgba(245,158,11,0.8)] transition-all hover:bg-amber/90"
          >
            Claim your role
            <span aria-hidden="true">◆</span>
          </a>
          <a
            href={site.discord}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface/50 px-5 py-2.5 text-sm font-medium text-ink transition-all hover:border-electric/50 hover:bg-surface"
          >
            Join the Discord
          </a>
        </div>
      </div>
    </section>
  );
}
