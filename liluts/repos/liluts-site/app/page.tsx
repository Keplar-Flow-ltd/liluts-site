import { BoxQuestion } from "@/components/box-question";
import { Community } from "@/components/community";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { ImpactDashboard } from "@/components/impact-dashboard";
import { Manifesto } from "@/components/manifesto";
import { Nav } from "@/components/nav";
import { ToolCatalog } from "@/components/tool-catalog";
import { TwoTierModel } from "@/components/two-tier-model";

/**
 * The liluts landing page.
 *
 * A single static route composing nine sections, top to bottom:
 * nav → hero → box question → manifesto → tool catalog → impact
 * dashboard → community → two-tier model → footer. Everything is a
 * server component; there is no client JS, no analytics, no tracking.
 *
 * The wrapper is a flex column with `min-h-screen` so the footer
 * sticks to the bottom of the viewport on short content and is
 * pushed down naturally when content overflows.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-night text-ink">
      <Nav />
      <main className="flex-1">
        <Hero />
        <BoxQuestion />
        <Manifesto />
        <ToolCatalog />
        <ImpactDashboard />
        <Community />
        <TwoTierModel />
      </main>
      <Footer />
    </div>
  );
}
