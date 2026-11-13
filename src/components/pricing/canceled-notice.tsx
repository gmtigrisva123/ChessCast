"use client";

import { useSearchParams } from "next/navigation";
import { Info } from "lucide-react";

/** Shown when Stripe sends the visitor back after abandoning checkout (`?canceled=1`). */
export function CanceledNotice() {
  if (!useSearchParams().get("canceled")) return null;
  return (
    <div className="shell pt-8">
      <p role="status" className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/[0.04] px-4 py-3 text-[14.5px] text-muted">
        <Info size={16} className="shrink-0 text-fg" /> Checkout was canceled and nothing was charged. Pick up where you left off whenever you like.
      </p>
    </div>
  );
}
