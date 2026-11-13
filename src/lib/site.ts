export const site = {
  name: "ChessCast",
  tagline: "Every game deserves a stage.",
  description:
    "ChessCast turns every chess game into a live show: AI hosts with real personalities call every move, and the audience bends the match with Chaos Cards.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://chesscast.io",
  emails: {
    hello: "hello@chesscast.io",
    partners: "partners@chesscast.io",
    invest: "invest@chesscast.io",
    support: "support@chesscast.io",
  },
  socials: {
    tiktok: "https://www.tiktok.com/@chesscast",
    youtube: "https://www.youtube.com/@chesscast",
    discord: "https://discord.gg/chesscast",
    x: "https://x.com/chesscast",
  },
};

export type NavItem = { href: string; label: string; hint: string; live?: boolean };

/** Product destinations — shown in the header. */
export const NAV: NavItem[] = [
  { href: "/live", label: "Arena", hint: "Watch or play, live", live: true },
  { href: "/royale", label: "Royale", hint: "100 players, one crown" },
  { href: "/court", label: "Court", hint: "The jury is you" },
  { href: "/pricing", label: "Pricing", hint: "Plans and Chaos Coins" },
];

/** Company destinations — shown in the footer, mobile menu and command menu. */
export const NAV_COMPANY: NavItem[] = [
  { href: "/partners", label: "Partners", hint: "Sponsorship, licence and API" },
  { href: "/investors", label: "Investors", hint: "Seed round" },
];
