import type { Metadata } from "next";
import { ArrowRight, Building2, Coins, Crown, HandCoins, Megaphone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { PageHero, SectionHeader } from "@/components/ui/section";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Investors",
  description: "ChessCast is building the entertainment layer for the world's oldest game. Our seed round is open.",
};

const THESIS = [
  { t: "The livestream economy", b: "Audiences already pay to interact with the people they watch on Twitch, Kick and TikTok Live.", c: "var(--color-violet)" },
  { t: "Real-time AI entertainment", b: "AI voice and content are now cheap and fast enough to call every game — not just the ones with star players.", c: "var(--color-ice)" },
  { t: "Paid gamification", b: "People happily spend on virtual items and surprise — no gambling required.", c: "var(--color-amber)" },
];

const MARKET = [
  { n: "650M", tag: "TAM", label: "chess players worldwide", w: 100 },
  { n: "120M", tag: "SAM", label: "people watching online gaming and chess content", w: 46 },
  { n: "2M", tag: "SOM", label: "target active users in year one", w: 9 },
];

const REVENUE = [
  { icon: Coins, name: "Chaos Cards", how: "Viewers buy cards that intervene directly in the live game.", who: "Live viewers" },
  { icon: Crown, name: "Memberships", how: "Unlock premium host voices and unlimited clips.", who: "Loyal fans" },
  { icon: HandCoins, name: "Tips", how: "Viewers tip so the AI hosts roast a player on request.", who: "Live viewers" },
  { icon: Megaphone, name: "Sponsorship", how: "Brands sponsor amateur events with their own AI host.", who: "Sponsors" },
  { icon: Building2, name: "License / API", how: "License the entertainment layer to other chess platforms.", who: "B2B partners" },
];

const ROADMAP = [
  { phase: "Phase 1", title: "MVP launch", items: ["Web app with AI commentary", "Chaos Cards beta", "Pilots with chess communities"], now: true },
  { phase: "Phase 2", title: "Expand the show", items: ["Chess Court and Chess Royale", "Mobile apps", "New AI hosts and the first rivalry storylines"] },
  { phase: "Phase 3", title: "Scale", items: ["Sponsored amateur leagues", "License / API for other platforms", "Limited-edition smart board"] },
];

const FUNDS = [
  { pct: 40, label: "Product and engineering", c: "var(--color-volt)" },
  { pct: 30, label: "Growth and viral content", c: "var(--color-ice)" },
  { pct: 15, label: "Operations and legal", c: "var(--color-amber)" },
  { pct: 15, label: "Team", c: "var(--color-rose)" },
];

const TEAM = [
  { role: "CEO · Founder", exp: "Game products, chess community, content-platform growth" },
  { role: "CTO", exp: "Real-time AI, livestreaming, game infrastructure" },
  { role: "CPO · Content", exp: "Entertainment production, livestream communities, esports" },
];

function FundsBar({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-3 gap-1", className)} role="img" aria-label={FUNDS.map((f) => `${f.label} ${f.pct}%`).join(", ")}>
      {FUNDS.map((f) => (
        <span key={f.label} className="h-full rounded-full" style={{ width: `${f.pct}%`, background: f.c }} />
      ))}
    </div>
  );
}

/** At-a-glance round card: only what we actually commit to, no invented traction. */
function RoundCard() {
  const rows: [string, React.ReactNode][] = [
    ["Stage", "Seed · open"],
    ["Runway", "18 months"],
    ["Revenue streams", "5"],
    ["Betting on outcomes", <span key="z" className="font-semibold text-volt">Zero</span>],
  ];
  return (
    <div className="card relative overflow-hidden p-6 sm:p-7">
      <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-volt/15 blur-3xl" aria-hidden="true" />
      <div className="relative flex items-center justify-between">
        <span className="eyebrow text-faint">Deal room</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-volt/15 px-2.5 py-1 text-[12px] font-semibold text-volt">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-volt" /> Round open
        </span>
      </div>
      <p className="display relative mt-7 text-[44px]">Seed round</p>
      <p className="relative mt-3 max-w-xs text-[14.5px] leading-relaxed text-muted">Building the entertainment layer for the world&apos;s oldest game.</p>
      <dl className="relative mt-7 divide-y divide-line border-y border-line">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between py-3 text-[14.5px]">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <FundsBar className="relative mt-6 h-2" />
      <p className="relative mt-2.5 font-mono text-[11.5px] text-faint">Use of funds — breakdown below</p>
    </div>
  );
}

export default function InvestorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Investors · Seed round"
        title={
          <>
            The next <span className="block text-volt">entertainment sport.</span>
          </>
        }
        lead="Chess, live drama and an audience that plays along — all on one screen. Our seed round is open to fund the next 18 months."
        actions={
          <ButtonLink href="#contact">
            Request the deck <ArrowRight size={16} />
          </ButtonLink>
        }
        aside={<RoundCard />}
      />

      <section className="shell py-20 sm:py-24" aria-labelledby="thesis-title">
        <SectionHeader
          eyebrow="Thesis"
          title={
            <span id="thesis-title">
              Three curves. <span className="block text-muted">One board.</span>
            </span>
          }
        />
        <ol className="mt-12 divide-y divide-line border-y border-line">
          {THESIS.map((t, i) => (
            <Reveal as="li" key={t.t} delay={i * 60} className="grid gap-3 py-8 md:grid-cols-[72px_1fr_1.2fr] md:items-baseline md:gap-6">
              <span className="nums font-mono text-[13px]" style={{ color: t.c }}>
                0{i + 1}
              </span>
              <h3 className="display text-[clamp(1.6rem,3vw,2.3rem)]">{t.t}</h3>
              <p className="text-[16px] leading-relaxed text-muted">{t.b}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-[18px] leading-relaxed">
          ChessCast is the first platform to put all three trends <span className="font-semibold text-volt">on a real chessboard.</span>
        </p>
      </section>

      <section className="border-y border-line bg-raise py-20 sm:py-24" aria-labelledby="market-title">
        <div className="shell">
          <SectionHeader eyebrow="Market" dot="var(--color-ice)" title={<span id="market-title">A huge audience nobody is entertaining.</span>} />
          <ul className="mt-12 space-y-7">
            {MARKET.map((m, i) => (
              <Reveal as="li" key={m.tag} delay={i * 80}>
                <p className="grid items-baseline gap-x-6 gap-y-1 sm:grid-cols-[56px_150px_1fr]">
                  <span className="font-mono text-[12.5px] text-volt">{m.tag}</span>
                  <strong className="nums display text-[46px] sm:text-[52px]">{m.n}</strong>
                  <span className="text-[15.5px] text-muted">{m.label}</span>
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.07]" aria-hidden="true">
                  <div className="h-full rounded-full bg-volt" style={{ width: `${m.w}%`, opacity: 1 - i * 0.25 }} />
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-[13px] text-faint">Early estimates — to be validated with market research before use in formal documents. Bars are illustrative, not to scale.</p>
        </div>
      </section>

      <section className="shell py-20 sm:py-24" aria-labelledby="revenue-title">
        <SectionHeader
          eyebrow="Revenue model"
          dot="var(--color-amber)"
          title={
            <span id="revenue-title">
              Five revenue streams. <span className="block text-muted">Zero betting.</span>
            </span>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {REVENUE.map((r, i) => (
            <Reveal as="li" key={r.name} delay={i * 60} className="card flex flex-col p-5">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/[0.07] text-volt">
                <r.icon size={19} />
              </span>
              <h3 className="mt-7 font-display text-[19px] font-semibold tracking-[-0.015em]">{r.name}</h3>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{r.how}</p>
              <p className="mt-5 font-mono text-[11.5px] text-faint">→ {r.who}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-raise py-20 sm:py-24" aria-labelledby="roadmap-title">
        <div className="shell">
          <SectionHeader eyebrow="Roadmap" title={<span id="roadmap-title">Where the money goes first.</span>} />
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {ROADMAP.map((r, i) => (
              <Reveal as="li" key={r.phase} delay={i * 100} className="relative border-t border-line pt-6 md:border-t-2" >
                <span className={cn("absolute -top-[7px] left-0 h-3 w-3 rounded-full", r.now ? "bg-volt shadow-[0_0_0_4px_rgb(212_255_63/0.2)]" : "bg-white/25")} aria-hidden="true" />
                <p className="font-mono text-[12px] text-faint">
                  {r.phase}
                  {r.now && <span className="text-volt"> · in progress</span>}
                </p>
                <h3 className="display mt-2.5 text-[28px]">{r.title}</h3>
                <ul className="mt-4 space-y-2 text-[15px] text-muted">
                  {r.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-faint" /> {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-20 sm:py-24" aria-labelledby="funds-title">
        <div className="card grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeader eyebrow="Raising · Seed" title={<span id="funds-title">Use of funds over 18 months.</span>} lead="Round size and terms are shared directly with interested investors." />
          </div>
          <div>
            <FundsBar className="h-4" />
            <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {FUNDS.map((f) => (
                <div key={f.label} className="flex items-baseline gap-3 border-b border-line pb-4">
                  <dd className="nums display w-[72px] text-[36px]">{f.pct}%</dd>
                  <dt className="flex items-center gap-2 text-[14.5px] text-muted">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: f.c }} />
                    {f.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="shell pb-20 sm:pb-24" aria-labelledby="team-title">
        <SectionHeader eyebrow="Founding team" title={<span id="team-title">Three seats at the table.</span>} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {TEAM.map((t) => (
            <li key={t.role} className="card p-6">
              <span className="block h-12 w-12 rounded-full bg-[conic-gradient(from_140deg,var(--color-volt),var(--color-ice),var(--color-amber),var(--color-volt))] p-[2px]" aria-hidden="true">
                <span className="block h-full w-full rounded-full bg-panel" />
              </span>
              <h3 className="mt-6 font-display text-[19px] font-semibold tracking-[-0.015em]">{t.role}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.exp}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-line pt-20 sm:pt-24" aria-labelledby="deck-title">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader eyebrow="Get the pitch deck" dot="var(--color-amber)" title={<span id="deck-title">Talk to the founders.</span>} lead="Send your details to receive the full deck and book a meeting." />
            <p className="mt-6 text-[15px] text-muted">
              Or email us directly:{" "}
              <a href={`mailto:${site.emails.invest}`} className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-volt">
                {site.emails.invest}
              </a>
            </p>
          </div>
          <ContactForm topics={["Seed investment", "Advisory", "Press"]} submitLabel="Request the deck" />
        </div>
      </section>
    </>
  );
}
