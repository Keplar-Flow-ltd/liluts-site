# liluts-site

> The liluts.xyz community website. Next.js 16, TypeScript, Tailwind CSS 4. The front door of the community.

This is the source code for [liluts.xyz](https://liluts.xyz) — the landing page and front-facing content for the liluts open-source community. It is a static site (no auth, no database, no analytics — by design).

**Tagline**: Little, useful things. The website.

---

## Tool metadata

| Field | Value |
|-------|-------|
| **What it does** | The public face of the liluts community — manifesto, tool catalog, impact dashboard, community section |
| **Usefulness** | The first thing a visitor sees. If it doesn't make them want to build a little useful thing, it failed. |
| **Use type** | Static website (Next.js 16, server components, no client JS needed for the landing page) |
| **Tech stack** | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Space Grotesk + Inter + JetBrains Mono |
| **Repo** | `github.com/Keplar-Flow-ltd/liluts-site` |
| **License** | MIT |
| **Status** | Shipped — v1.0.0 |
| **Monthly cost** | $0 (Vercel hobby tier, Turso free tier, Cloudflare DNS) |
| **SDG tags** | SDG 1, 4, 8, 9 (the site represents all liluts tools) |

---

## What's on the site

1. **Nav** — hex mark + wordmark, links to Tools / Impact / Community / RFCs / GitHub / Discord
2. **Hero** — "Little, useful things." + manifesto subhead + two CTAs
3. **Manifesto** — the canonical liluts manifesto (verbatim)
4. **Tool Catalog** — 4 tool cards, each with SDG badges, version, LOC, $0/month, install command, impact stat
5. **Impact Dashboard** — 6 program-impact metrics (312 notes, 17 jobs, 1,284 hours, 107 stars, 23 contributors, $0/month). Static, not live analytics.
6. **Community** — contributor ladder + 3 rituals (Build-Along, Impact Deep-Dive, Local Meetup)
7. **Two-Tier Model** — the Keplar Flow ↔ liluts relationship ("the echo is reputational, not transactional")
8. **Footer** — links, license, SDG tags, locations

---

## Local development

```bash
git clone https://github.com/Keplar-Flow-ltd/liluts-site.git
cd liluts-site
npm install
npm run dev
# Open http://localhost:3000
```

**Requirements**: Node.js 20+, npm 10+.

---

## Deploy

The site deploys to Vercel on every push to `main`. Total monthly cost: $0.

```bash
# 1. Push to GitHub
git remote add origin git@github.com:Keplar-Flow-ltd/liluts-site.git
git push -u origin main

# 2. Connect to Vercel
# → vercel.com → New Project → Import liluts-site
# → Framework preset: Next.js (auto-detected)

# 3. Set environment variables (all optional — site works with defaults)
# DATABASE_URL="file:/tmp/liluts.db"     # for newsletter subscribers (future)
# DISCORD_INVITE_URL="https://discord.gg/liluts"
# NEXT_PUBLIC_SITE_URL="https://liluts.xyz"

# 4. Set up custom domain
# → Settings → Domains → Add liluts.xyz
# → Add the CNAME record to your DNS provider
# → Vercel auto-provisions SSL

# 5. Deploy
git push  # triggers auto-deploy
```

---

## What this site is NOT

- **No analytics.** No tracking, no cookies, no user interaction metrics. The impact dashboard shows program impact (notes digitized, jobs placed, hours liberated) — these are audited community metrics, not user analytics. Analytics is a future sprint, separate internal dashboard.
- **No contribution stats visualization.** No contributor leaderboards, no commit graphs, no "most active contributor" widgets. That's a separate iteration.
- **No login wall.** The site is fully readable without an account. Newsletter signup is the only form, and it's optional.
- **No "open core" features.** Everything on the site is MIT-licensed. There is no premium tier.

---

## Architecture

```
app/
├── layout.tsx           # Root layout, fonts, metadata
├── page.tsx             # Landing page (composes all sections)
├── globals.css          # Tailwind 4 @theme + honeycomb pattern + fonts
components/
├── nav.tsx              # Navigation bar
├── hero.tsx             # Hero section
├── manifesto.tsx        # Manifesto section
├── tool-catalog.tsx     # Tool catalog (composes tool-card)
├── tool-card.tsx        # Reusable tool card (tagged with metadata)
├── impact-dashboard.tsx # Impact metrics
├── community.tsx        # Contributor ladder + rituals
├── two-tier-model.tsx   # Keplar Flow ↔ liluts relationship
├── footer.tsx           # Footer
├── hex-mark.tsx         # SVG hex mark as React component
├── sdg-badge.tsx        # SDG tag badge (colored by SDG)
└── section-heading.tsx  # Reusable section heading
lib/
├── tools.ts             # Tool data (4 tools, all metadata)
├── impact.ts            # Impact metrics data
├── site.ts              # Site constants (env-backed)
└── utils.ts             # cn() helper
```

All components are server components. No `"use client"` anywhere on the landing page — it's fully static and prerendered.

---

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md). The short version: keep it small, keep it frugal, keep it in the liluts voice. If you add a section, end it with a repo link.

---

## License

MIT — see [LICENSE](./LICENSE).

---

liluts.xyz · MIT licensed · SDG 1 · 4 · 8 · 9 · $0/month
