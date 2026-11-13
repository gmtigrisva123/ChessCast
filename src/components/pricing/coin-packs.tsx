"use client";

import { COIN_PACKS } from "@/lib/catalog";
import { useUI } from "@/lib/store";
import { cn, formatMoney, formatNum } from "@/lib/utils";
import { Coin } from "../ui/coin";

/** One-off coin packs. Each tile opens the checkout. */
export function CoinPacks() {
  const openCheckout = useUI((s) => s.openCheckout);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {COIN_PACKS.map((p) => {
        const total = p.coins + p.bonus;
        const featured = p.tag === "Best value";
        return (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => openCheckout({ kind: "coin", id: p.id })}
              className={cn(
                "group relative flex h-full w-full flex-col rounded-3xl border p-6 text-left transition-[border-color,background-color,transform] duration-300 ease-out-expo hover:-translate-y-1",
                featured ? "border-volt/60 bg-volt/[0.06]" : "border-line bg-white/[0.025] hover:border-line-strong",
              )}
            >
              <div className="flex h-6 items-center justify-between">
                <span className="text-[14px] font-medium text-muted">{p.name}</span>
                {p.tag && <span className={cn("rounded-full px-2.5 py-0.5 text-[11.5px] font-bold", featured ? "bg-volt text-volt-ink" : "bg-white/[0.1] text-fg")}>{p.tag}</span>}
              </div>
              <div className="nums display mt-6 flex items-center gap-2.5 text-[44px]">
                <Coin className="h-8 w-8" /> {formatNum(total)}
              </div>
              <p className="nums mt-2 h-5 text-[13.5px] text-muted">
                {p.bonus > 0 ? (
                  <>
                    {formatNum(p.coins)} <span className="font-semibold text-volt">+ {formatNum(p.bonus)} bonus</span>
                  </>
                ) : (
                  "Enough for a few cards"
                )}
              </p>
              <span
                className={cn(
                  "nums mt-6 inline-flex h-11 items-center justify-center rounded-full text-[15px] font-semibold transition-colors",
                  featured ? "bg-volt text-volt-ink" : "bg-white/[0.08] text-fg group-hover:bg-fg group-hover:text-ink",
                )}
              >
                {formatMoney(p.price)}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
