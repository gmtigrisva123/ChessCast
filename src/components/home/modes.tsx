import Link from "next/link";
import { ArrowUpRight, Gavel, Scissors, Trophy } from "lucide-react";
import { FenBoard } from "../chess/board";
import { HostAvatar } from "../ui/host-avatar";
import { Reveal } from "../ui/reveal";
import { SectionHeader } from "../ui/section";
import { cn } from "@/lib/utils";

function ModeCard({
  href,
  title,
  body,
  tag,
  row,
  className,
  children,
}: {
  href: string;
  title: string;
  body: string;
  tag: React.ReactNode;
  /** Put the visual beside the copy on wide screens. */
  row?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "card group relative flex h-full flex-col overflow-hidden p-6 transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-white/[0.045] sm:p-7",
        row && "sm:flex-row sm:gap-8",
        className,
      )}
    >
      <div className={cn("min-w-0", row && "sm:flex-1")}>
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow inline-flex items-center gap-2 text-muted">{tag}</span>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-volt group-hover:text-volt-ink">
            <ArrowUpRight size={16} />
          </span>
        </div>
        <h3 className="display mt-4 text-[30px] sm:text-[34px]">{title}</h3>
        <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-muted">{body}</p>
      </div>
      {children}
    </Link>
  );
}

// 100 seats, 25 still standing — a fixed pattern so the server and client render the same grid.
const ALIVE = new Set([3, 8, 11, 17, 22, 26, 29, 34, 37, 41, 45, 48, 52, 56, 59, 63, 66, 70, 74, 77, 81, 85, 88, 93, 97]);

export function Modes() {
  return (
    <section className="shell py-20 sm:py-24" aria-labelledby="modes-title">
      <SectionHeader
        eyebrow="More than a stream"
        dot="var(--color-ice)"
        title={
          <span id="modes-title">
            One board. <span className="block text-muted">Four ways to lose your evening.</span>
          </span>
        }
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <ModeCard
            href="/live"
            title="The Arena"
            body="A live game, three hosts, a chat that never calms down. Watch, throw cards, tip for roasts — or sit down and play the bot yourself."
            tag={
              <>
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-live" /> Live now
              </>
            }
            row
          >
            <div className="mt-8 flex items-end justify-center sm:mt-0 sm:w-[44%] sm:shrink-0" aria-hidden="true">
              <div className="relative w-full max-w-[280px] translate-y-10 transition-transform duration-500 ease-out-expo group-hover:translate-y-6">
                <FenBoard fen="r2q1rk1/pp2bppp/2n1bn2/3p4/3P4/2NBBN2/PP3PPP/R2Q1RK1 w - - 0 11" highlight={["d3", "h7"]} className="rounded-xl" />
              </div>
            </div>
          </ModeCard>
        </Reveal>

        <Reveal delay={90} className="lg:row-span-2">
          <ModeCard
            href="/live"
            title="Auto-clips"
            body="When the hype spikes, the moment is cut for you: the move, the host's reaction, ready to share."
            tag={
              <>
                <Scissors size={13} /> Highlights
              </>
            }
          >
            <div className="mt-8 flex flex-1 items-end justify-center" aria-hidden="true">
              <div className="w-[200px] translate-y-8 rounded-[26px] border border-line-strong bg-ink p-2.5 shadow-pop transition-transform duration-500 ease-out-expo group-hover:translate-y-4">
                <div className="mb-2 flex items-center justify-between px-1 text-[10px] text-faint">
                  <span className="font-mono">0:15</span>
                  <span className="rounded bg-live-deep px-1 font-bold text-white">CLIP</span>
                </div>
                <FenBoard fen="6k1/5ppp/8/8/8/8/5PPP/3Q2K1 w - - 0 30" highlight={["d1", "d8"]} className="rounded-lg" />
                <div className="mt-2.5 flex items-start gap-2 px-0.5 pb-3">
                  <HostAvatar id="blunder" size={24} />
                  <p className="text-[11px] leading-snug text-fg/90">
                    <span className="font-semibold text-rose">Blunder:</span> And that&apos;s a wrap. Officially deleted.
                  </p>
                </div>
              </div>
            </div>
          </ModeCard>
        </Reveal>

        <Reveal delay={60}>
          <ModeCard
            href="/royale"
            title="Chess Royale"
            body="100 players, one shrinking arena, a crown for whoever is left."
            tag={
              <>
                <Trophy size={13} /> Weekly
              </>
            }
          >
            <div className="mt-auto grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] pt-8" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <span key={i} className={cn("aspect-square rounded-[3px]", ALIVE.has(i) ? "bg-volt" : "bg-white/[0.08]")} />
              ))}
            </div>
            <p className="nums mt-3 font-mono text-[11.5px] text-faint">Round 3 · 25 of 100 standing</p>
          </ModeCard>
        </Reveal>

        <Reveal delay={120}>
          <ModeCard
            href="/court"
            title="Chess Court"
            body="Stalling? Typing “EZ”? The AI lawyers argue. The jury — you — decides."
            tag={
              <>
                <Gavel size={13} /> In session
              </>
            }
          >
            <div className="mt-auto pt-8" aria-hidden="true">
              <div className="flex h-2.5 overflow-hidden rounded-full bg-white/[0.08]">
                <span className="h-full w-[68%] rounded-full bg-live" />
              </div>
              <div className="nums mt-3 flex justify-between font-mono text-[11.5px]">
                <span className="text-live">Guilty 68%</span>
                <span className="text-faint">Innocent 32%</span>
              </div>
            </div>
          </ModeCard>
        </Reveal>
      </div>
    </section>
  );
}
