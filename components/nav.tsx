import { HexMark } from "@/components/hex-mark";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

interface NavLink {
  label: string;
  href: string;
}

/** Primary nav links. Anchor links scroll to in-page sections;
 *  external links open the open-source doors. */
const links: NavLink[] = [
  { label: "Tools", href: "#tools" },
  { label: "Impact", href: "#impact" },
  { label: "Community", href: "#community" },
  { label: "RFCs", href: site.discussions },
  { label: "GitHub", href: site.github },
];

/**
 * Sticky top navigation.
 *
 * Translucent night surface with a backdrop blur so the honeycomb
 * bleeds through subtly. The wordmark (hex mark + "liluts") anchors
 * the left; section + external links sit center-right; the Discord
 * CTA is the single ask. On small screens the link list is hidden
 * to keep the bar honest — the page's sections are short scrolls
 * away, and the Discord button stays within thumb reach. No client
 * JS, no mobile-menu state.
 */
export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-night/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="liluts home"
        >
          <HexMark className="h-7 w-7 text-electric transition-transform duration-500 group-hover:rotate-[30deg]" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            liluts
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={site.discord}
          className={cn(
            "inline-flex items-center gap-2 rounded-lg bg-electric px-4 py-2 text-sm font-medium text-white",
            "shadow-[0_0_24px_-8px_rgba(59,130,246,0.8)] transition-all",
            "hover:bg-electric/90 hover:shadow-[0_0_32px_-6px_rgba(59,130,246,1)]",
          )}
        >
          Join the Discord
        </a>
      </div>
    </header>
  );
}
