import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PlanCards } from "../pricing/plan-cards";
import { Faq, type FaqItem } from "../ui/faq";
import { Reveal } from "../ui/reveal";
import { SectionHeader } from "../ui/section";

export function PricingTeaser() {
  return (
    <section className="shell py-20 sm:py-24" aria-labelledby="pricing-title">
      <SectionHeader
        align="center"
        eyebrow="Pricing"
        title={
          <span id="pricing-title">
            Free to watch. <span className="block text-muted">Cheap to cause trouble.</span>
          </span>
        }
        lead="Everyone gets the live show. Members get premium voices, unlimited clips and a monthly stack of Chaos Coins."
      />
      <Reveal className="mt-12">
        <PlanCards />
      </Reveal>
      <p className="mt-8 text-center text-[14.5px] text-muted">
        Just want coins?{" "}
        <Link href="/pricing#coins" className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-volt">
          See coin packs and card prices
        </Link>
      </p>
    </section>
  );
}

const QUESTIONS: FaqItem[] = [
  {
    q: "Is this gambling?",
    a: "No. Chaos Coins are virtual entertainment items that trigger in-show effects. They can't be exchanged for money, can't be withdrawn, and are never used to bet on the result of a game.",
  },
  {
    q: "Do the players agree to the chaos?",
    a: "Yes. Chaos Cards only work in games where both players switch on Chaos Mode — and the players earn a share of every card thrown into their game.",
  },
  {
    q: "Are the hosts real people?",
    a: "They're AI characters. Each one has a fixed personality, voice and rivalry, and reacts to the actual moves on the board in real time.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can watch, play the bot and spend your 300 welcome coins as a guest. Sign in when you want your wallet on every device.",
  },
];

export function HomeFaq() {
  return (
    <section className="shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-title">
      <SectionHeader eyebrow="Questions" title={<span id="faq-title">Fair questions.</span>} lead="The short answers. The long ones are on the pricing page and in the terms." />
      <Faq items={QUESTIONS} name="home-faq" />
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="shell pb-8" aria-labelledby="cta-title">
      <div className="relative overflow-hidden rounded-[32px] bg-volt px-6 py-16 text-volt-ink sm:px-14 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: "conic-gradient(#131800 25%, transparent 0 50%, #131800 0 75%, transparent 0)",
            backgroundSize: "112px 112px",
            maskImage: "linear-gradient(to left, #000 5%, transparent 62%)",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl">
          <h2 id="cta-title" className="display text-[clamp(2.6rem,7vw,5.5rem)]">
            The board is set. The hosts are warming up.
          </h2>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-volt-ink/75">Walk in, pick a side, throw something. Your first 300 coins are on us.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/live"
              className="inline-flex h-[52px] items-center gap-2 rounded-full bg-volt-ink px-7 text-[16px] font-semibold text-volt transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Watch live <ArrowRight size={18} />
            </Link>
            <Link
              href="/live?mode=play"
              className="inline-flex h-[52px] items-center rounded-full border border-volt-ink/30 px-7 text-[16px] font-semibold transition-colors hover:bg-volt-ink/10"
            >
              Play the bot
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
