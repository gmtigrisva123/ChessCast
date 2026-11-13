"use client";

import type { Color, PieceSymbol, Square } from "chess.js";
import { memo, useEffect, useMemo, useRef } from "react";
import type { PieceMap } from "@/lib/chess/tracker";
import { PIECE_NAME } from "@/lib/hosts";
import { cn } from "@/lib/utils";
import { Piece } from "./piece";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
const SQUARES: Square[] = Array.from({ length: 64 }, (_, i) => `${FILES[i % 8]}${8 - Math.floor(i / 8)}` as Square);

const col = (sq: string) => sq.charCodeAt(0) - 97;
const row = (sq: string) => 8 - Number(sq[1]);

export type BoardProps = {
  pieces: PieceMap;
  last?: { from: Square; to: Square } | null;
  check?: Square | null;
  selected?: Square | null;
  /** Legal destinations of the selected piece. */
  targets?: Square[];
  /** Squares hidden by Fog of War (always whole ranks). */
  fog?: Square[];
  /** Bump to play a one-shot colour wash (a Chaos Card landed). */
  flash?: number;
  flashColor?: string;
  /** Bump to shake the board (Earthquake). */
  shake?: number;
  /** When set, squares become buttons and report clicks. */
  onSquare?: (sq: Square) => void;
  coords?: boolean;
  className?: string;
  label?: string;
};

/**
 * The 2D board. Pieces keep stable ids, so every move is a CSS transform transition
 * rather than a re-mount — smooth on any device, no canvas.
 */
export const Board = memo(function Board({
  pieces,
  last,
  check,
  selected,
  targets,
  fog,
  flash = 0,
  flashColor = "#d4ff3f",
  shake = 0,
  onSquare,
  coords = true,
  className,
  label = "Chess board",
}: BoardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const list = useMemo(() => Object.values(pieces), [pieces]);
  const occupied = useMemo(() => {
    const m = new Map<string, { type: PieceSymbol; color: Color }>();
    for (const p of list) m.set(p.square, p);
    return m;
  }, [list]);
  const targetSet = useMemo(() => new Set(targets ?? []), [targets]);
  const fogSet = useMemo(() => new Set(fog ?? []), [fog]);

  const fogBand = useMemo(() => {
    if (!fog?.length) return null;
    const rows = fog.map(row);
    const top = Math.min(...rows);
    return { top: `${top * 12.5}%`, height: `${(Math.max(...rows) - top + 1) * 12.5}%` };
  }, [fog]);

  useEffect(() => {
    if (!shake || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current.animate(
      [
        { transform: "translate(0,0) rotate(0)" },
        { transform: "translate(-7px,3px) rotate(-0.9deg)" },
        { transform: "translate(6px,-4px) rotate(0.8deg)" },
        { transform: "translate(-5px,-2px) rotate(-0.6deg)" },
        { transform: "translate(4px,3px) rotate(0.4deg)" },
        { transform: "translate(-2px,1px) rotate(-0.2deg)" },
        { transform: "translate(0,0) rotate(0)" },
      ],
      { duration: 650, easing: "ease-in-out" },
    );
  }, [shake]);

  const interactive = Boolean(onSquare);

  return (
    <div
      ref={ref}
      className={cn("board", className)}
      role={interactive ? "group" : "img"}
      aria-label={label}
    >
      <div className="board-squares">
        {SQUARES.map((sq, i) => {
          const r = Math.floor(i / 8);
          const f = i % 8;
          const dark = (r + f) % 2 === 1;
          const piece = occupied.get(sq);
          const isTarget = targetSet.has(sq);
          const props = {
            className: "sq",
            "data-dark": dark ? "" : undefined,
            "data-last": last && (last.from === sq || last.to === sq) ? "" : undefined,
            "data-selected": selected === sq ? "" : undefined,
            "data-check": check === sq ? "" : undefined,
            "data-target": isTarget ? (piece ? "capture" : "move") : undefined,
          };
          const inner = coords ? (
            <>
              {f === 0 && (
                <span className="sq-coord" data-rank aria-hidden="true">
                  {8 - r}
                </span>
              )}
              {r === 7 && (
                <span className="sq-coord" data-file aria-hidden="true">
                  {FILES[f]}
                </span>
              )}
            </>
          ) : null;
          if (!interactive) {
            return (
              <div key={sq} {...props}>
                {inner}
              </div>
            );
          }
          const desc = piece ? `${sq}, ${piece.color === "w" ? "white" : "black"} ${PIECE_NAME[piece.type]}` : `${sq}, empty`;
          return (
            <button
              key={sq}
              type="button"
              {...props}
              aria-label={isTarget ? `Move to ${desc}` : desc}
              aria-pressed={selected === sq || undefined}
              onClick={() => onSquare?.(sq)}
            >
              {inner}
            </button>
          );
        })}
      </div>

      <div className="board-pieces" aria-hidden="true">
        {list.map((p) => (
          <div
            key={p.id}
            className="piece"
            data-moved={last?.to === p.square ? "" : undefined}
            data-fogged={fogSet.has(p.square) ? "" : undefined}
            style={{ transform: `translate(${col(p.square) * 100}%, ${row(p.square) * 100}%)` }}
          >
            <Piece type={p.type} color={p.color} />
          </div>
        ))}
      </div>

      {fogBand && <div className="board-fog" style={fogBand} aria-hidden="true" />}
      {flash > 0 && <div key={flash} className="board-flash" style={{ background: flashColor }} aria-hidden="true" />}
    </div>
  );
});

/** A static, server-renderable board for thumbnails and case files. */
export function FenBoard({
  fen,
  highlight = [],
  className,
  label = "Chess position",
}: {
  fen: string;
  highlight?: string[];
  className?: string;
  label?: string;
}) {
  const cells: ({ type: PieceSymbol; color: Color } | null)[] = [];
  for (const ch of fen.split(" ")[0]) {
    if (ch === "/") continue;
    if (/\d/.test(ch)) for (let i = 0; i < Number(ch); i++) cells.push(null);
    else cells.push({ type: ch.toLowerCase() as PieceSymbol, color: ch === ch.toUpperCase() ? "w" : "b" });
  }
  const hl = new Set(highlight);
  return (
    <div className={cn("board", className)} role="img" aria-label={label}>
      <div className="board-squares">
        {SQUARES.map((sq, i) => {
          const dark = (Math.floor(i / 8) + (i % 8)) % 2 === 1;
          const c = cells[i];
          return (
            <div key={sq} className="sq" data-dark={dark ? "" : undefined} data-last={hl.has(sq) ? "" : undefined}>
              {c && (
                <div className="absolute inset-0 p-[9%]">
                  <Piece type={c.type} color={c.color} className="h-full w-full overflow-visible" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
