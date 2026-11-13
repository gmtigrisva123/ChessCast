import { cn } from "@/lib/utils";

/** Chaos Coin glyph. */
export function Coin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("h-4 w-4 shrink-0", className)} aria-hidden="true">
      <circle cx="10" cy="10" r="9.25" fill="#d4ff3f" />
      <circle cx="10" cy="10" r="6.9" fill="none" stroke="#131800" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M11.3 4.2 6.3 10.9h3.2l-.9 4.9 5.1-6.9h-3.3Z" fill="#131800" />
    </svg>
  );
}

export function CoinAmount({ value, className, coinClassName }: { value: React.ReactNode; className?: string; coinClassName?: string }) {
  return (
    <span className={cn("nums inline-flex items-center gap-1.5 font-medium", className)}>
      <Coin className={coinClassName} />
      {value}
    </span>
  );
}
