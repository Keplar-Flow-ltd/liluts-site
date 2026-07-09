import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

/**
 * Display face — Space Grotesk. Used for headings, the wordmark,
 * and large figures. Geometric but human; reads as "built, not bought."
 */
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-var",
  display: "swap",
});

/**
 * Body face — Inter. The quiet workhorse for paragraphs and UI labels.
 */
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body-var",
  display: "swap",
});

/**
 * Mono face — JetBrains Mono. For install commands, metric figures,
 * and the eyebrows that frame each section.
 */
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-var",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://liluts.xyz";

const description =
  "Open source that gives back human time. MIT-licensed micro-tools, each tagged to a UN Sustainable Development Goal.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "liluts — little, useful things",
    template: "%s · liluts",
  },
  description,
  applicationName: "liluts",
  keywords: [
    "liluts",
    "open source",
    "MIT license",
    "frugal AI",
    "micro-tools",
    "little useful things",
    "UN SDG",
    "SDG 1",
    "SDG 4",
    "SDG 8",
    "SDG 9",
    "Keplar Flow",
    "Decent Work Initiative",
  ],
  authors: [{ name: "liluts community", url: SITE_URL }],
  creator: "Keplar Flow Limited",
  publisher: "Keplar Flow Limited",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "liluts",
    title: "liluts — little, useful things",
    description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: "liluts — little, useful things",
    description,
    creator: "@lilutshq",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

/**
 * Root layout. Server component — no client islands on this page.
 * The three next/font variables are attached to <html> so the
 * `@theme` font tokens in globals.css resolve site-wide.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
