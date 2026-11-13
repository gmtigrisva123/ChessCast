"use client";

import { Chess, type Square } from "chess.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Flame, Pause, Play } from "lucide-react";
import { CHAOS_CARDS, type ChaosCardId } from "@/lib/catalog";
import { chaosQuake, fogRows } from "@/lib/chess/chaos";
import { evaluate, pickMove } from "@/lib/chess/engine";
import { applyMove, piecesFromFen, relocate, type PieceMap } from "@/lib/chess/tracker";
import { commentChaos, commentMove, HOSTS, type HostId } from "@/lib/hosts";
import { cn } from "@/lib/utils";
import { Board } from "../chess/board";
import { ChaosIcon } from "../ui/chaos-card";
import { HostAvatar, VoiceBars } from "../ui/host-avatar";

const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
const PLAYERS = { w: "pawnstorm_23", b: "QueenSlayer" } as const;
const DEMO_CARDS: ChaosCardId[] = ["fog", "earthquake", "spotlight"];

type View = { pieces: PieceMap; last: { from: Square; to: Square } | null; check: Square | null };
type Caption = { host: HostId; text: string; key: number };

const fresh = (): View => ({ pieces: piecesFromFen(START), last: null, check: null });

/**
 * A real game, played by the engine and called by the hosts, right in the hero.
 * It only runs while it is on screen and the tab is visible, and it can be paused.
 */
export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const chess = useRef(new Chess());
  const ply = useRef(0);
  const [view, setView] = useState<View>(fresh);
  const [caption, setCaption] = useState<Caption>({ host: "gambit", text: "WE ARE LIVE! Somebody is losing a queen tonight!", key: 0 });
  const [fog, setFog] = useState<{ squares: Square[]; left: number }>({ squares: [], left: 0 });
  const [fx, setFx] = useState({ flash: 0, shake: 0, color: "#d4ff3f" });
  const [hype, setHype] = useState(28);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const spotlight = useRef(false);

  const say = useCallback((host: HostId, text: string) => setCaption((c) => ({ host, text, key: c.key + 1 })), []);

  // Respect reduced-motion: start paused, the visitor can press play.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = useCallback(() => {
    const c = chess.current;
    if (c.isGameOver() || ply.current > 110) {
      chess.current = new Chess();
      ply.current = 0;
      setView(fresh());
      setFog({ squares: [], left: 0 });
      say("zugzwang", "New game. Let's see how quickly they ruin this one.");
      return;
    }
    const mover = c.turn();
    const before = evaluate(c);
    const pickedMove = pickMove(c.fen(), { depth: 2, chaos: 0.07, slack: 45 });
    if (!pickedMove) return;
    const mv = c.move(pickedMove);
    const after = evaluate(c);
    const sign = mover === "w" ? 1 : -1;
    setView((v) => ({
      pieces: applyMove(v.pieces, mv).pieces,
      last: { from: mv.from, to: mv.to },
      check: c.inCheck() ? (c.findPiece({ type: "k", color: c.turn() })[0] ?? null) : null,
    }));
    setFog((f) => (f.left > 1 ? { squares: f.squares, left: f.left - 1 } : { squares: [], left: 0 }));
    const lines = commentMove({
      san: mv.san,
      piece: mv.piece,
      captured: mv.captured,
      to: mv.to,
      player: PLAYERS[mover],
      opponent: PLAYERS[mover === "w" ? "b" : "w"],
      check: c.inCheck(),
      mate: c.isCheckmate(),
      castle: mv.isKingsideCastle() || mv.isQueensideCastle(),
      promotion: mv.isPromotion(),
      swing: (after - before) * sign - 40,
      evalAfter: after * sign,
      ply: ply.current,
      spotlight: spotlight.current,
    });
    spotlight.current = false;
    ply.current += 1;
    say(lines[0].host, lines[0].text);
    setHype((h) => Math.min(100, Math.max(14, h * 0.86 + lines[0].hype * 0.7)));
  }, [say]);

  const running = onScreen && !paused;
  useEffect(() => {
    if (!running) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      if (document.visibilityState === "visible") step();
      t = setTimeout(loop, 2100 + Math.random() * 900);
    };
    t = setTimeout(loop, 1400);
    return () => clearTimeout(t);
  }, [running, step]);

  const throwCard = (id: ChaosCardId) => {
    const card = CHAOS_CARDS.find((c) => c.id === id)!;
    if (id === "fog") setFog({ squares: fogRows(), left: 6 });
    if (id === "earthquake") {
      const r = chaosQuake(chess.current.fen());
      if (r) {
        chess.current = new Chess(r.fen);
        setView((v) => ({ ...v, pieces: relocate(v.pieces, r.from, r.to), last: { from: r.from, to: r.to } }));
      }
    }
    if (id === "spotlight") spotlight.current = true;
    setFx((f) => ({ flash: f.flash + 1, shake: id === "earthquake" ? f.shake + 1 : f.shake, color: card.accent }));
    setHype((h) => Math.min(100, h + 34));
    const line = commentChaos(id, "you")[0];
    say(line.host, line.text.replace(/\byou just threw\b/, "You just threw"));
  };

  const host = HOSTS[caption.host];

  return (
    <div ref={root} className="relative">
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-volt/[0.13] blur-[90px]" aria-hidden="true" />

      <div className="rounded-[28px] border border-line-strong bg-raise p-3 shadow-pop sm:p-4">
        {/* Broadcast bar */}
        <div className="flex items-center gap-3 px-1 pb-3">
          <span className="inline-flex h-6 items-center gap-1.5 rounded-md bg-live-deep px-1.5 text-[10.5px] font-bold tracking-wide text-white">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" /> LIVE
          </span>
          <span className="min-w-0 truncate text-[13.5px] font-medium">
            {PLAYERS.w} <span className="text-faint">vs</span> {PLAYERS.b}
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Flame size={13} className={hype >= 70 ? "text-live" : "text-muted"} aria-hidden="true" />
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/[0.1] sm:w-24" role="meter" aria-label="Hype" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(hype)}>
              <div className="h-full rounded-full transition-[width,background-color] duration-700 ease-out" style={{ width: `${hype}%`, background: hype >= 70 ? "var(--color-live)" : "var(--color-volt)" }} />
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play the demo game" : "Pause the demo game"}
              className="grid h-7 w-7 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
            </button>
          </div>
        </div>

        <Board
          pieces={view.pieces}
          last={view.last}
          check={view.check}
          fog={fog.squares}
          flash={fx.flash}
          flashColor={fx.color}
          shake={fx.shake}
          label={`Demo game: ${PLAYERS.w} versus ${PLAYERS.b}, played live by the engine.`}
          className="rounded-2xl"
        />

        {/* Lower third */}
        <div className="mt-3 flex min-h-[68px] items-center gap-3 rounded-2xl bg-white/[0.04] px-3.5 py-2.5" aria-live="off">
          <HostAvatar id={caption.host} size={40} speaking={running} />
          <div key={caption.key} className="rise min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[12px] font-semibold" style={{ color: host.color }}>
              {host.name}
              <VoiceBars color={host.color} active={running} className="h-2.5" />
            </div>
            <p className="mt-0.5 line-clamp-2 text-[14.5px] leading-snug">{caption.text}</p>
          </div>
        </div>

        {/* Try a card */}
        <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
          <span className="eyebrow mr-1 text-[10.5px] text-faint">Try a card — free</span>
          {DEMO_CARDS.map((id) => {
            const card = CHAOS_CARDS.find((c) => c.id === id)!;
            return (
              <button
                key={id}
                type="button"
                onClick={() => throwCard(id)}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 text-[13px] font-medium transition-[border-color,background-color,transform] duration-200 hover:bg-white/[0.08] active:scale-95",
                )}
                style={{ "--c": card.accent } as React.CSSProperties}
              >
                <ChaosIcon id={id} size={14} className="text-[var(--c)]" />
                {card.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
