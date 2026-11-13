import { HOSTS, type HostId } from "@/lib/hosts";
import { HostAvatar } from "../ui/host-avatar";

const QUOTES: [HostId, string][] = [
  ["gambit", "ROOK SACRIFICE! NOBODY ASKED FOR IT AND I LOVE IT!"],
  ["zugzwang", "Minus two point four. Exactly as I predicted."],
  ["blunder", "That hurts more than getting left on read."],
  ["gambit", "CHECK! The king is running and the crowd is on its feet!"],
  ["zugzwang", "A waiting move. As thrilling as watching paint dry."],
  ["blunder", "The pawn just glowed up. Main character energy."],
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {QUOTES.map(([id, text], i) => (
        <li key={i} className="flex items-center gap-3 whitespace-nowrap px-7 text-[15px]">
          <HostAvatar id={id} size={26} />
          <span className="font-semibold" style={{ color: HOSTS[id].color }}>
            {HOSTS[id].name}
          </span>
          <span className="text-fg/85">“{text}”</span>
        </li>
      ))}
    </ul>
  );
}

/** Broadcast-style ticker of host lines. Pauses on hover; static under reduced motion. */
export function Ticker() {
  return (
    <section aria-label="What the hosts sound like" className="border-y border-line bg-raise">
      <div className="fade-x group flex overflow-hidden py-4">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
