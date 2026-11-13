import { ArrowRight, ShieldCheck } from "lucide-react";
import { CHAOS_CARDS } from "@/lib/catalog";
import { ButtonLink } from "../ui/button";
import { ChaosCard } from "../ui/chaos-card";
import { SectionHeader } from "../ui/section";

export function ChaosDeck() {
  return (
    <section className="border-y border-line bg-raise py-20 sm:py-24" aria-labelledby="chaos-title">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeader
            eyebrow="Chaos Cards"
            dot="var(--color-violet)"
            title={
              <span id="chaos-title">
                Six cards. <span className="text-muted">Zero mercy.</span>
              </span>
            }
            lead="Don't just watch the game — reach into it. Every card has a real effect on the board, the clock or the hosts."
          />
          <ButtonLink href="/live" variant="secondary">
            Throw one now <ArrowRight size={16} />
          </ButtonLink>
        </div>

        <ul className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {CHAOS_CARDS.map((c, i) => (
            <li key={c.id} className="w-[78%] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none">
              <ChaosCard card={c} index={i} />
            </li>
          ))}
        </ul>

        <p className="mt-8 flex max-w-2xl items-start gap-2.5 text-[14px] leading-relaxed text-muted">
          <ShieldCheck size={17} className="mt-0.5 shrink-0 text-volt" />
          <span>
            Chaos only happens in games where both players switch on Chaos Mode, and they earn a share of every card thrown. Coins are never used to bet on who wins.
          </span>
        </p>
      </div>
    </section>
  );
}
