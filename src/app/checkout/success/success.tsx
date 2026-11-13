"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Check, Loader2, TriangleAlert } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Coin } from "@/components/ui/coin";
import { useAccount } from "@/lib/account";
import { site } from "@/lib/site";
import { useWallet } from "@/lib/store";
import { formatNum } from "@/lib/utils";

type Item = { kind: "coin" | "plan"; id: string; cycle?: "monthly" | "yearly"; label: string; amount: number; coins: number };

export function SuccessView() {
  const sessionId = useSearchParams().get("session_id");
  const [state, setState] = useState<"loading" | "ok" | "error">(sessionId ? "loading" : "error");
  const [item, setItem] = useState<Item | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    let live = true;
    fetch(`/api/checkout/verify?session_id=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json())
      .then((j: { paid?: boolean; item?: Item }) => {
        if (!live) return;
        if (!j.paid || !j.item) throw new Error("unpaid");
        if (useAccount.getState().email !== null) {
          // Signed in: the Stripe webhook credits the server wallet. Pull it now and once more in case the webhook is a beat behind.
          void useAccount.getState().refresh();
          setTimeout(() => void useAccount.getState().refresh(), 4000);
        } else {
          const w = useWallet.getState();
          w.purchase({ label: j.item.label, amount: j.item.amount, coins: j.item.coins, provider: "stripe" }, sessionId);
          if (j.item.kind === "plan") w.setPlan(j.item.id as "pro" | "lord", j.item.cycle ?? "monthly");
        }
        setItem(j.item);
        setState("ok");
      })
      .catch(() => live && setState("error"));
    return () => {
      live = false;
    };
  }, [sessionId]);

  if (state === "loading") {
    return (
      <div className="flex flex-col items-center gap-4 text-muted" role="status">
        <Loader2 className="animate-spin" size={28} />
        Confirming your payment…
      </div>
    );
  }

  if (state === "ok" && item) {
    return (
      <div className="rise">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-volt text-volt-ink">
          <Check size={38} strokeWidth={2.6} />
        </span>
        <h1 className="display mt-8 text-[clamp(2.4rem,6vw,3.8rem)]">Payment successful</h1>
        <p className="mt-4 text-[17px] text-muted">{item.label}</p>
        {item.coins > 0 && (
          <p className="nums mt-3 inline-flex items-center gap-2 rounded-full bg-volt/15 px-4 py-2 text-[16px] font-semibold text-volt">
            <Coin /> +{formatNum(item.coins)} Chaos Coins added
          </p>
        )}
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/live" size="lg">
            Go cause some chaos
          </ButtonLink>
          <ButtonLink href="/" size="lg" variant="secondary">
            Home
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div role="alert">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-live/15 text-live">
        <TriangleAlert size={36} />
      </span>
      <h1 className="display mt-8 text-[clamp(2rem,5vw,3rem)]">We couldn&apos;t confirm that payment</h1>
      <p className="mx-auto mt-4 max-w-md text-[16px] leading-relaxed text-muted">
        If you were charged, your purchase is safe — email{" "}
        <a href={`mailto:${site.emails.support}`} className="text-fg underline underline-offset-4">
          {site.emails.support}
        </a>{" "}
        with your receipt and we&apos;ll sort it out.
      </p>
      <ButtonLink href="/pricing" variant="secondary" className="mt-8">
        Back to pricing
      </ButtonLink>
    </div>
  );
}
