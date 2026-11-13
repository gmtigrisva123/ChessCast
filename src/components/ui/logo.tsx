import { cn } from "@/lib/utils";

/** The ChessCast mark: a knight on an on-air tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("h-8 w-8", className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#d4ff3f" />
      <g fill="#131800" transform="translate(4.5 3.5) scale(0.86)">
        <path d="M21.5 46c-.6-7.2 5.2-11.2 5.4-16.4l-7.3 3.8c-3.4 1.7-7-1.5-5.7-5.1l1.3-3.5c1.3-3.5 4.2-6.7 7.9-9.3L21.7 7.2l7.4 4.7c10.8-1.6 19.5 6.3 19.5 18.1 0 6.2-1.7 11.2-3.1 16Z" />
        <rect x="13" y="50" width="38" height="8.5" rx="3.2" />
        <rect x="17.5" y="44.5" width="29" height="7" rx="2.6" />
      </g>
      <circle cx="23.8" cy="21.8" r="1.9" fill="#d4ff3f" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-7 w-7" />
      <span className="font-display text-[19px] font-bold tracking-[-0.03em] [font-stretch:92%]">
        Chess<span className="text-volt">Cast</span>
      </span>
    </span>
  );
}
