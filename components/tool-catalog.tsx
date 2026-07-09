import { SectionHeading } from "@/components/section-heading";
import { ToolCard } from "@/components/tool-card";
import { tools } from "@/lib/tools";

/**
 * Tool catalog — the four little things, side by side.
 *
 * Each tool is a self-contained card (see `ToolCard`); the catalog
 * just lays them out in a responsive grid and frames them with a
 * short editorial line. The grid is two-up on `sm` so a reader can
 * compare tools at a glance, and one-up on phones so the metadata
 * never has to fight for width.
 */
export function ToolCatalog() {
  return (
    <section id="tools" className="border-t border-line/60 bg-night">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeading
          eyebrow="The catalog"
          title="Four little things"
          description="Each tool is small enough to read in one sitting, MIT-licensed, and tagged to a UN SDG. If it can't run for $0/month, it doesn't ship."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
}
