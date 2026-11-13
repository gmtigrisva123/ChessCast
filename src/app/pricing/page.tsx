import type { Metadata } from "next";
import { BadgeCheck, CircleSlash, CreditCard, Undo2 } from "lucide-react";
import { Suspense } from "react";
import { CanceledNotice } from "@/components/pricing/canceled-notice";
import { CoinPacks } from "@/components/pricing/coin-packs";
import { PlanCards } from "@/components/pricing/plan-cards";
import { ButtonLink } from "@/components/ui/button";
import { ChaosIcon } from "@/components/ui/chaos-card";
import { Coin } from "@/components/ui/coin";
import { Faq, type FaqItem } from "@/components/ui/faq";
import { PageHero, SectionHeader } from "@/components/ui/section";
import { CHAOS_CARDS, chaosCardCost } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Pricing",
  description: "ChessCast is free to watch. Memberships add premium host voices, unlimited clips and monthly Chaos Coins. Coin packs start at $0.99.",
};

const FAQ: FaqItem[] = [
  {
    q: "Are Chaos Coins gambling?",
    a: "No. Coins are virtual entertainment items that trigger in-show effects (Chaos Cards, tips for the hosts). They can't be exchanged for money, can't be withdrawn, and are never used to bet on the result of a game.",
  },
  {
    q: "How can I pay?",
    a: "Visa, Mastercard, American Express and the wallets our payment processor supports where available, such as Apple Pay and Google Pay. Card details are handled directly by Stripe — ChessCast never stores your card number.",
  },
  {
    q: "Can I cancel my membership at any time?",
    a: "Yes. Turn off renewal whenever you like — your perks stay active until the end of the period you've paid for, and any coins you've received stay in your wallet.",
  },
  {
    q: "What if a Chaos Card can't take effect?",
    a: "If the position doesn't allow the card to work (for example, there are no pieces left to swap), the card isn't played and no coins are charged.",
  },
  {
    q: "Do players agree to the chaos?",
    a: "Yes. Only games where both players switch on Chaos Mode accept Chaos Cards, and players earn a revenue share from every card thrown into their game.",
  },
  {
    q: "We're a business. Can we sponsor a tournament?",
    a: "See the Partners page for sponsorship packages and the licence / API, or send us the contact form — the team replies within one business day.",
  },
];

const PROMISES = [
  { icon: CreditCard, title: "Secure checkout", body: "Payments are handled by Stripe. We never see your card number." },
  { icon: Undo2, title: "Cancel any time", body: "Perks stay until the end of the period you paid for." },
  { icon: CircleSlash, title: "Never betting", body: "Coins have no cash value and can't be wagered on a result." },
  { icon: BadgeCheck, title: "Fair cards", body: "If a card can't be played, you aren't charged." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Free to watch. <span className="block text-muted">Cheap to cause trouble.</span>
          </>
        }
        lead="Everyone gets the live show. Members get premium host voices, unlimited clips and a monthly stack of Chaos Coins. Or just grab a few coins when the mood strikes."
      />

      <Suspense fallback={null}>
        <CanceledNotice />
      </Suspense>

      <section className="shell py-16 sm:py-20" aria-labelledby="plans-title">
        <h2 id="plans-title" className="sr-only">
          Memberships
        </h2>
        <PlanCards />
      </section>

      <section id="coins" className="scroll-mt-24 border-y border-line bg-raise py-20 sm:py-24" aria-labelledby="coins-title">
        <div className="shell">
          <SectionHeader
            eyebrow="Chaos Coins"
            title={<span id="coins-title">Top up when you need it.</span>}
            lead="One-off packs, no subscription. Bigger packs come with bonus coins. New here? Your first 300 are free."
          />
          <div className="mt-12">
            <CoinPacks />
          </div>
        </div>
      </section>

      <section className="shell py-20 sm:py-24" aria-labelledby="cards-title">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeader
              eyebrow="Card prices"
              dot="var(--color-violet)"
              title={<span id="cards-title">What a coin buys.</span>}
              lead="Six Chaos Cards, priced by how much trouble they cause. Members pay 10% less on every one."
            />
            <ButtonLink href="/live" variant="secondary" className="mt-8">
              Try them in the Arena
            </ButtonLink>
          </div>
          <div className="overflow-hidden rounded-3xl border border-line">
            <table className="w-full text-left text-[14.5px]">
              <caption className="sr-only">Chaos Card prices in coins</caption>
              <thead>
                <tr className="border-b border-line bg-white/[0.03] text-[12.5px] text-faint">
                  <th scope="col" className="px-4 py-3 font-medium sm:px-5">
                    Card
                  </th>
                  <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">
                    Lasts
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium sm:px-5">
                    Members
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CHAOS_CARDS.map((c) => (
                  <tr key={c.id}>
                    <th scope="row" className="px-4 py-3.5 font-normal sm:px-5">
                      <span className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: `color-mix(in srgb, ${c.accent} 16%, transparent)`, color: c.accent }}>
                          <ChaosIcon id={c.id} size={17} />
                        </span>
                        <span>
                          <span className="block font-semibold">{c.name}</span>
                          <span className="block text-[12.5px] text-faint">{c.rarity}</span>
                        </span>
                      </span>
                    </th>
                    <td className="hidden px-4 py-3.5 text-muted sm:table-cell">{c.durationLabel}</td>
                    <td className="nums px-4 py-3.5 text-right">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Coin /> {c.cost}
                      </span>
                    </td>
                    <td className="nums px-4 py-3.5 text-right text-volt sm:px-5">{chaosCardCost(c.id, "pro")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="shell pb-20 sm:pb-24" aria-label="Our promises">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <li key={p.title} className="bg-ink p-6">
              <p.icon size={20} className="text-volt" />
              <h3 className="mt-4 text-[16px] font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell grid gap-12 pb-8 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="pricing-faq-title">
        <SectionHeader eyebrow="Questions" title={<span id="pricing-faq-title">Before you pay.</span>} lead="Still unsure? Email support@chesscast.io and a human will answer." />
        <Faq items={FAQ} name="pricing-faq" />
      </section>
    </>
  );
}
