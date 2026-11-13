import type { Metadata } from "next";
import { Crown, Shrink, Users, Zap } from "lucide-react";
import { RoyaleSim, SeasonCard } from "@/components/royale/royale";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { PageHero, SectionHeader } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Chess Royale",
  description: "100 players, one shrinking arena, one crown. A weekly knockout season with Chaos Cards always on.",
};

const RULES = [
  { icon: Users, title: "100 walk in", body: "Every season seats exactly one hundred players. Reserve early — seats go fast." },
  { icon: Shrink, title: "The arena shrinks", body: "Three-minute games, win or go home. Each round cuts the field in half." },
  { icon: Zap, title: "Chaos is always on", body: "Viewers can throw cards into any board at any time. Nobody is safe, especially the favourite." },
  { icon: Crown, title: "One crown", body: "The last player standing takes the season crown and opens next week's show." },
];

export default function RoyalePage() {
  return (
    <>
      <PageHero
        eyebrow="Chess Royale · Weekly"
        dot="var(--color-amber)"
        title={
          <>
            100 enter. <span className="block text-volt">One crown.</span>
          </>
        }
        lead="A knockout season every Saturday night. Short games, a shrinking field and a crowd armed with Chaos Cards. Reserve a seat now, it's free."
        actions={
          <ButtonLink href="#simulate" variant="secondary">
            See how a season plays out
          </ButtonLink>
        }
        aside={<SeasonCard />}
      />

      <section id="simulate" className="shell scroll-mt-24 py-20 sm:py-24" aria-labelledby="sim-title">
        <SectionHeader eyebrow="Try it" title={<span id="sim-title">Watch the field collapse.</span>} lead="Run a full season in thirty seconds. Every square is a player; ratings tilt the odds, but upsets happen." />
        <div className="mt-12">
          <RoyaleSim />
        </div>
      </section>

      <section className="border-t border-line bg-raise py-20 sm:py-24" aria-labelledby="rules-title">
        <div className="shell">
          <SectionHeader eyebrow="The rules" dot="var(--color-amber)" title={<span id="rules-title">Simple enough to shout.</span>} />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 70} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-amber/15 text-amber">
                  <r.icon size={20} />
                </span>
                <h3 className="display mt-6 text-[24px]">{r.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{r.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
