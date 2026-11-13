import Link from "next/link";
import { NAV, NAV_COMPANY, site } from "@/lib/site";
import { Logo } from "../ui/logo";

const COLUMNS = [
  { title: "Product", links: NAV.map((n) => ({ href: n.href, label: n.label })) },
  { title: "Company", links: [...NAV_COMPANY.map((n) => ({ href: n.href, label: n.label })), { href: `mailto:${site.emails.hello}`, label: "Contact" }] },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of Service" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms#coins", label: "Coin policy" },
    ],
  },
  {
    title: "Follow",
    links: [
      { href: site.socials.tiktok, label: "TikTok" },
      { href: site.socials.youtube, label: "YouTube" },
      { href: site.socials.discord, label: "Discord" },
      { href: site.socials.x, label: "X" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="shell grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-muted">{site.tagline} AI hosts call every move. The crowd bends the game.</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[12.5px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-volt" />
            Entertainment only — coins have no cash value and are never used to bet.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="eyebrow text-faint">{c.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => {
                  const external = l.href.startsWith("http");
                  return (
                    <li key={l.label}>
                      {external || l.href.startsWith("mailto:") ? (
                        <a href={l.href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="text-[14.5px] text-muted transition-colors hover:text-fg">
                          {l.label}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[14.5px] text-muted transition-colors hover:text-fg">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-5 text-[13px] text-faint">
          <span>© 2026 ChessCast. All rights reserved.</span>
          <span className="font-mono">Made for people who clap at blunders.</span>
        </div>
      </div>
    </footer>
  );
}
