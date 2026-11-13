import { HOSTS, type HostId } from "@/lib/hosts";
import { cn } from "@/lib/utils";
import { Piece } from "../chess/piece";

/** A host's face: their signature colour and their piece. */
export function HostAvatar({ id, size = 40, speaking = false, className }: { id: HostId; size?: number; speaking?: boolean; className?: string }) {
  const h = HOSTS[id];
  return (
    <span
      className={cn("relative inline-grid shrink-0 place-items-center rounded-full transition-shadow duration-300", className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, color-mix(in srgb, ${h.color} 100%, white 25%), ${h.color} 55%, color-mix(in srgb, ${h.color} 60%, black))`,
        boxShadow: speaking ? `0 0 0 2px var(--color-ink), 0 0 0 4px ${h.color}, 0 0 24px ${h.color}88` : "inset 0 0 0 1px rgb(255 255 255 / 0.25)",
      }}
      aria-hidden="true"
    >
      <Piece type={h.piece} color="b" fill="#101214" line="#101214" className="h-[62%] w-[62%]" />
    </span>
  );
}

/** Tiny equaliser shown while a host is talking. */
export function VoiceBars({ color, active = true, className }: { color: string; active?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex h-3 items-end gap-[2px]", className)} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn("w-[2.5px] origin-bottom rounded-full", active && "animate-bars")}
          style={{ height: "100%", background: color, animationDelay: `${i * 0.14}s`, transform: active ? undefined : "scaleY(0.3)" }}
        />
      ))}
    </span>
  );
}
