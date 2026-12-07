import { HexMark } from "@/components/hex-mark";
import { site } from "@/lib/site";

interface FooterCol {
  heading: string;
  links: { label: string; href: string }[];
}

/** Footer link columns — the open doors out of the page. */
const columns: FooterCol[] = [
  {
    heading: "Build",
    links: [
      { label: "Tools", href: "#tools" },
      { label: "Impact", href: "#impact" },
      { label: "Community", href: "#community" },
      { label: "RFCs", href: site.discussions },
    ],
  },
  {
    heading: "Open",
    links: [
      { label: "GitHub", href: site.github },
      { label: "Discord", href: site.discord },
      { label: "@lilutshq", href: site.twitter },
      { label: "liluts.xyz", href: site.url },
    ],
  },
];

/**
 * Footer — the colophon.
 *
 * Brand block on the left, two link columns on the right, and a
 * bottom rail with the legal + geographic essentials: MIT license,
 * the four SDGs, and the three places liluts is built from. The
 * year is resolved server-side at render.
 */
export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line/60 bg-night">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand block. */}
          <div>
            <div className="flex items-center gap-2.5">
              <HexMark className="h-7 w-7 text-electric" />
              <span className="font-display text-lg font-semibold tracking-tight text-ink">
                liluts
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Little, useful things. MIT-licensed micro-tools, tagged to UN
              SDGs 1·4·8·9.
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              Abuja · Lagos · remote
            </p>
          </div>

          {/* Link columns. */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ink/80 transition-colors hover:text-electric"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom rail. */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line/60 pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} Keplar Flow Limited · MIT licensed</p>
          <p className="font-mono">
            SDG 1 · 4 · 8 · 9 · {site.discord.replace("https://", "")} ·
            github.com/Keplar-Flow-ltd
          </p>
        </div>
      </div>
    </footer>
  );
}
