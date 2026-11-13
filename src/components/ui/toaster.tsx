"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, CircleAlert, Sparkles, X, Zap } from "lucide-react";
import { useUI, type ToastTone } from "@/lib/store";

const TONE: Record<ToastTone, { icon: typeof Check; color: string }> = {
  success: { icon: Check, color: "var(--color-volt)" },
  danger: { icon: CircleAlert, color: "var(--color-live)" },
  chaos: { icon: Zap, color: "var(--color-violet)" },
  neutral: { icon: Sparkles, color: "var(--color-muted)" },
};

export function Toaster() {
  const toasts = useUI((s) => s.toasts);
  const dismiss = useUI((s) => s.dismiss);
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex flex-col items-center gap-2 p-4 sm:p-6"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const tone = TONE[t.tone ?? "neutral"];
          const Icon = tone.icon;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line-strong bg-elev p-3.5 pr-2 shadow-pop"
            >
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in srgb, ${tone.color} 16%, transparent)`, color: tone.color }}>
                <Icon size={15} strokeWidth={2.4} />
              </span>
              <div className="min-w-0 flex-1 py-0.5">
                <div className="text-[14.5px] font-medium leading-snug">{t.title}</div>
                {t.body && <div className="mt-0.5 text-[13.5px] leading-snug text-muted">{t.body}</div>}
              </div>
              <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-faint hover:bg-white/[0.08] hover:text-fg">
                <X size={15} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
