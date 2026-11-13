"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, type Plan } from "@/lib/catalog";
import { useUI, useWallet } from "@/lib/store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn, formatMoney } from "@/lib/utils";
import { Button, ButtonLink } from "../ui/button";

type Cycle = "monthly" | "yearly";

function PlanCard({ plan, cycle, current }: { plan: Plan; cycle: Cycle; current: boolean }) {
  const openCheckout = useUI((s) => s.openCheckout);
  const price = cycle === "yearly" ? plan.yearly : plan.monthly;
  const free = plan.id === "free";
  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-6 sm:p-7",
        plan.highlight ? "border-volt/70 bg-[linear-gradient(180deg,rgb(212_255_63/0.09),transparent_45%)] shadow-[0_30px_80px_-40px_rgb(212_255_63/0.5)]" : "border-line bg-white/[0.025]",
      )}
    >
      {plan.highlight && <span className="absolute -top-3 left-6 rounded-full bg-volt px-3 py-1 text-[11.5px] font-bold text-volt-ink">Most popular</span>}
      <h3 className="display text-[28px]">{plan.name}</h3>
      <p className="mt-2 min-h-[2.8em] text-[14.5px] leading-snug text-muted">{plan.tagline}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="nums display text-[52px]">{formatMoney(price)}</span>
        {!free && <span className="text-[14.5px] text-muted">/ {cycle === "yearly" ? "year" : "month"}</span>}
      </div>
      <p className="nums mt-1.5 h-5 text-[13px] text-faint">
        {free ? "Free forever" : cycle === "yearly" ? `That's ${formatMoney(Math.round(plan.yearly / 12))} a month, billed yearly` : "Billed monthly, cancel any time"}
      </p>

      <div className="mt-6">
        {free ? (
          <ButtonLink href="/live" variant="secondary" className="w-full">
            Start watching
          </ButtonLink>
        ) : current ? (
          <Button variant="secondary" className="w-full" disabled>
            <Check size={16} /> Your current plan
          </Button>
        ) : (
          <Button variant={plan.highlight ? "primary" : "secondary"} className="w-full" onClick={() => openCheckout({ kind: "plan", id: plan.id, cycle })}>
            Get {plan.name}
          </Button>
        )}
      </div>

      <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[14.5px]">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-fg/90">
            <Check size={16} strokeWidth={2.4} className={cn("mt-[3px] shrink-0", plan.highlight ? "text-volt" : "text-muted")} />
            {f}
          </li>
        ))}
      </ul>
    </article>
  );
}

/** Membership cards with a monthly / yearly switch. */
export function PlanCards() {
  const [cycle, setCycle] = useState<Cycle>("monthly");
  const plan = useWallet((s) => s.plan);
  const hydrated = useHydrated();
  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div role="group" aria-label="Billing period" className="flex rounded-full border border-line p-1">
          {(["monthly", "yearly"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cycle === c}
              onClick={() => setCycle(c)}
              className={cn("h-9 rounded-full px-4 text-[14px] font-medium capitalize transition-colors", cycle === c ? "bg-fg text-ink" : "text-muted hover:text-fg")}
            >
              {c}
            </button>
          ))}
        </div>
        <span className={cn("rounded-full px-2.5 py-1 text-[12.5px] font-semibold transition-colors", cycle === "yearly" ? "bg-volt text-volt-ink" : "bg-volt/15 text-volt")}>Save 20% yearly</span>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <PlanCard key={p.id} plan={p} cycle={cycle} current={hydrated && plan === p.id && p.id !== "free"} />
        ))}
      </div>
    </div>
  );
}
