"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Lock, ShieldCheck } from "lucide-react";
import { useAccount } from "@/lib/account";
import { getCoinPack, getPlan } from "@/lib/catalog";
import { useUI, useWallet, type CheckoutTarget } from "@/lib/store";
import { formatMoney, formatNum } from "@/lib/utils";
import { Button } from "../ui/button";
import { Coin } from "../ui/coin";
import { Modal, ModalClose } from "../ui/modal";

type Item = { kind: "coin" | "plan"; id: string; cycle?: "monthly" | "yearly"; label: string; description: string; amount: number; coins: number; per?: string };

function resolve(req: CheckoutTarget | null): Item | null {
  if (!req) return null;
  if (req.kind === "coin") {
    const p = getCoinPack(req.id);
    if (!p) return null;
    return { kind: "coin", id: p.id, label: `${p.name} pack`, description: `${formatNum(p.coins)} coins${p.bonus ? ` + ${formatNum(p.bonus)} bonus` : ""}`, amount: p.price, coins: p.coins + p.bonus };
  }
  const p = getPlan(req.id);
  if (!p || p.id === "free") return null;
  const yearly = req.cycle === "yearly";
  return {
    kind: "plan",
    id: p.id,
    cycle: yearly ? "yearly" : "monthly",
    label: `${p.name} membership`,
    description: p.tagline,
    amount: yearly ? p.yearly : p.monthly,
    coins: yearly ? p.monthlyCoins * 12 : p.monthlyCoins,
    per: yearly ? "year" : "month",
  };
}

type Phase = "review" | "loading" | "demo" | "processing" | "done" | "error";

export function CheckoutModal() {
  const req = useUI((s) => s.checkout);
  const toast = useUI((s) => s.toast);
  // Keep the last item on screen while the dialog animates out.
  const [item, setItem] = useState<Item | null>(null);
  const [phase, setPhase] = useState<Phase>("review");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const next = resolve(req);
    if (next) {
      setItem(next);
      setPhase("review");
      setError(null);
    }
  }, [req]);

  const busy = phase === "loading" || phase === "processing";
  const close = () => {
    if (!busy) useUI.getState().openCheckout(null);
  };

  async function pay() {
    if (!item) return;
    setPhase("loading");
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: item.kind, id: item.id, cycle: item.cycle }),
      });
      const j = (await r.json()) as { url?: string; demo?: boolean; error?: string };
      if (!r.ok) throw new Error(j.error ?? "We couldn't start the checkout.");
      if (j.url) {
        window.location.href = j.url;
        return;
      }
      setPhase("demo");
    } catch (e) {
      setError((e as Error).message || "We couldn't start the checkout.");
      setPhase("error");
    }
  }

  async function confirmDemo() {
    if (!item) return;
    setPhase("processing");
    await new Promise((r) => setTimeout(r, 900));
    const w = useWallet.getState();
    w.purchase({ label: item.label, amount: item.amount, coins: item.coins, provider: "demo" });
    if (item.kind === "plan") w.setPlan(item.id as "pro" | "lord", item.cycle ?? "monthly");
    setPhase("done");
    toast({ title: "Purchase complete", body: item.coins ? `+${formatNum(item.coins)} Chaos Coins added to your wallet.` : undefined, tone: "success" });
    // A signed-in wallet lives on the server; the demo credit is local only.
    if (useAccount.getState().email !== null) setTimeout(() => useAccount.getState().refresh(), 4000);
  }

  return (
    <Modal open={Boolean(req)} onClose={close} label="Checkout" width={440}>
      {item && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="eyebrow text-faint">{phase === "done" ? "Receipt" : "Checkout"}</div>
              <h2 className="display mt-3 text-[28px]">{item.label}</h2>
              <p className="mt-1.5 text-[14.5px] text-muted">{item.description}</p>
            </div>
            <ModalClose onClose={close} className="-mr-2 -mt-2" />
          </div>

          <dl className="mt-6 divide-y divide-line rounded-2xl border border-line text-[14.5px]">
            {item.coins > 0 && (
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted">{item.kind === "plan" ? `Coins included${item.cycle === "yearly" ? " (12 months)" : ""}` : "You receive"}</dt>
                <dd className="nums inline-flex items-center gap-1.5 font-semibold">
                  <Coin /> {formatNum(item.coins)}
                </dd>
              </div>
            )}
            <div className="flex items-center justify-between px-4 py-3">
              <dt className="text-muted">{item.per ? `Billed every ${item.per}` : "One-time payment"}</dt>
              <dd className="nums text-[17px] font-semibold">{formatMoney(item.amount)}</dd>
            </div>
          </dl>

          <div className="mt-5" aria-live="polite">
            {(phase === "review" || phase === "loading" || phase === "error") && (
              <>
                {phase === "error" && (
                  <p role="alert" className="mb-3 rounded-xl border border-live/40 bg-live/10 px-3.5 py-2.5 text-[13.5px] text-fg">
                    {error} Nothing was charged.
                  </p>
                )}
                <Button className="w-full" size="lg" onClick={pay} disabled={phase === "loading"}>
                  {phase === "loading" ? <Loader2 size={17} className="animate-spin" /> : <Lock size={16} />}
                  {phase === "loading" ? "Opening secure checkout…" : phase === "error" ? "Try again" : `Pay ${formatMoney(item.amount)}`}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[12.5px] text-faint">
                  <ShieldCheck size={14} /> Secure payment by Stripe. Cancel any time.
                </p>
              </>
            )}

            {(phase === "demo" || phase === "processing") && (
              <>
                <p className="mb-3 rounded-xl border border-line bg-white/[0.04] px-3.5 py-3 text-[13.5px] leading-relaxed text-muted">
                  <span className="font-medium text-fg">Demo mode.</span> Payments aren&apos;t connected on this site yet, so no card is needed and nothing is charged. Continue to add the items to your wallet.
                </p>
                <Button className="w-full" size="lg" onClick={confirmDemo} disabled={phase === "processing"}>
                  {phase === "processing" && <Loader2 size={17} className="animate-spin" />}
                  {phase === "processing" ? "Adding to your wallet…" : "Complete demo purchase"}
                </Button>
              </>
            )}

            {phase === "done" && (
              <div className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-volt text-volt-ink">
                  <Check size={26} strokeWidth={2.6} />
                </span>
                <p className="mt-4 text-[16px] font-medium">You&apos;re all set.</p>
                <p className="mt-1 text-[14px] text-muted">{item.kind === "plan" ? "Your membership is active." : "Your coins are ready to spend."}</p>
                <Button className="mt-5 w-full" variant="secondary" onClick={close}>
                  Done
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
