import { Activity, CloudFog, Dices, Shuffle, Sparkles, TimerOff, type LucideIcon } from "lucide-react";
import type { ChaosCard as Card, ChaosCardId } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { Coin } from "./coin";

export const CHAOS_ICON: Record<ChaosCardId, LucideIcon> = {
  fog: CloudFog,
  random: Dices,
  swap: Shuffle,
  freeze: TimerOff,
  spotlight: Sparkles,
  earthquake: Activity,
};

export function ChaosIcon({ id, size = 18, className }: { id: ChaosCardId; size?: number; className?: string }) {
  const Icon = CHAOS_ICON[id];
  return <Icon size={size} className={className} strokeWidth={2} />;
}

/** The collectible face of a Chaos Card (marketing + pricing). */
export function ChaosCard({ card, className, index }: { card: Card; className?: string; index?: number }) {
  return (
    <article
      className={cn(
        "group relative flex h-full min-h-[260px] w-full flex-col overflow-hidden rounded-[22px] border border-line bg-panel p-4 transition-transform duration-300 ease-out-expo hover:-translate-y-1.5 sm:min-h-[280px] sm:p-5",
        className,
      )}
      style={{ "--c": card.accent } as React.CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(120% 70% at 50% 0%, color-mix(in srgb, ${card.accent} 26%, transparent), transparent 65%)` }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: `inset 0 0 0 1px ${card.accent}66` }} aria-hidden="true" />

      <div className="relative flex items-center justify-between">
        <span className="eyebrow" style={{ color: card.accent }}>
          {card.rarity}
        </span>
        {index !== undefined && <span className="nums font-mono text-[11px] text-faint">0{index + 1}/06</span>}
      </div>

      <div className="relative mt-auto pt-6 sm:pt-8">
        <span
          className="grid h-12 w-12 place-items-center rounded-2xl transition-transform sm:h-14 sm:w-14 duration-300 ease-spring group-hover:-rotate-6 group-hover:scale-110"
          style={{ background: `color-mix(in srgb, ${card.accent} 16%, transparent)`, color: card.accent, boxShadow: `inset 0 0 0 1px ${card.accent}40` }}
        >
          <ChaosIcon id={card.id} size={26} />
        </span>
        <h3 className="display mt-4 text-[21px] sm:mt-5 sm:text-[26px]">{card.name}</h3>
        <p className="mt-2 text-[13.5px] leading-snug text-muted">{card.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5 text-[13px]">
          <span className="nums inline-flex items-center gap-1.5 font-semibold">
            <Coin /> {card.cost}
          </span>
          <span className="font-mono text-[11px] text-faint sm:text-[11.5px]">{card.durationLabel}</span>
        </div>
      </div>
    </article>
  );
}
