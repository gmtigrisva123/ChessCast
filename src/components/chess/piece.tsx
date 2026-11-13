import type { Color, PieceSymbol } from "chess.js";
import type { ReactNode } from "react";

/**
 * The ChessCast piece set — original flat silhouettes drawn on a 64×64 grid.
 * Each piece is a handful of primitives; they are painted twice (a fat outline pass,
 * then the fill pass) so overlapping shapes merge into one clean contour.
 */

const BASE = (
  <>
    <rect x="13" y="50" width="38" height="8.5" rx="3.2" />
    <rect x="17.5" y="44.5" width="29" height="7" rx="2.6" />
  </>
);

const SHAPES: Record<PieceSymbol, ReactNode> = {
  p: (
    <>
      <circle cx="32" cy="19.5" r="8.6" />
      <rect x="23" y="27" width="18" height="5" rx="2.5" />
      <path d="M27.2 30h9.6c.6 6.4 3 11 6.4 15.5H20.8c3.4-4.5 5.8-9.1 6.4-15.5Z" />
      {BASE}
    </>
  ),
  r: (
    <>
      <rect x="16.5" y="9" width="8" height="10" rx="1.6" />
      <rect x="28" y="9" width="8" height="10" rx="1.6" />
      <rect x="39.5" y="9" width="8" height="10" rx="1.6" />
      <rect x="16.5" y="15" width="31" height="9.5" rx="2" />
      <path d="M21 23h22l2.2 22.5H18.8Z" />
      {BASE}
    </>
  ),
  n: (
    <>
      <path d="M21.5 46c-.6-7.2 5.2-11.2 5.4-16.4l-7.3 3.8c-3.4 1.7-7-1.5-5.7-5.1l1.3-3.5c1.3-3.5 4.2-6.7 7.9-9.3L21.7 7.2l7.4 4.7c10.8-1.6 19.5 6.3 19.5 18.1 0 6.2-1.7 11.2-3.1 16Z" />
      {BASE}
    </>
  ),
  b: (
    <>
      <circle cx="32" cy="8.2" r="3.3" />
      <path d="M32 10.5c7.6 6.2 11.5 13 11.5 18.6 0 6.2-5 10.4-11.5 10.4s-11.5-4.2-11.5-10.4c0-5.6 3.9-12.4 11.5-18.6Z" />
      <rect x="21.5" y="37.5" width="21" height="5.5" rx="2.7" />
      <path d="M26.5 42h11l4 4h-19Z" />
      {BASE}
    </>
  ),
  q: (
    <>
      <circle cx="12.5" cy="17.5" r="3.4" />
      <circle cx="22.3" cy="12" r="3.4" />
      <circle cx="32" cy="10" r="3.4" />
      <circle cx="41.7" cy="12" r="3.4" />
      <circle cx="51.5" cy="17.5" r="3.4" />
      <path d="M12.5 18.5 21.2 31l1.1-17.5L28.6 30 32 11.5 35.4 30l6.3-16.5L42.8 31l8.7-12.5-5.3 23H17.8Z" />
      <rect x="17" y="39" width="30" height="6.5" rx="3" />
      {BASE}
    </>
  ),
  k: (
    <>
      <rect x="29.8" y="3" width="4.4" height="14" rx="1.2" />
      <rect x="25" y="6.7" width="14" height="4.4" rx="1.2" />
      <path d="M32 15.5c4.6 0 7.4 3 7.8 6.6 5-3 12.7-.5 12.7 6.7 0 5.4-3.7 9.2-7 12.7h-27c-3.3-3.5-7-7.3-7-12.7 0-7.2 7.7-9.7 12.7-6.7.4-3.6 3.2-6.6 7.8-6.6Z" />
      <rect x="17" y="39" width="30" height="6.5" rx="3" />
      {BASE}
    </>
  ),
};

/** Interior line work, painted in the outline colour on top of the fill. */
const DETAILS: Partial<Record<PieceSymbol, ReactNode>> = {
  n: (
    <>
      <circle cx="23.8" cy="20.5" r="1.7" stroke="none" fill="currentColor" />
      <path d="M33.5 14.5c6.2 2.2 9.8 8 9.8 15.5" fill="none" />
    </>
  ),
  b: <path d="m35.8 17.8-5.6 8.4" fill="none" />,
  k: <path d="M32 22.5v16" fill="none" />,
  r: <path d="M21.5 28.5h21" fill="none" />,
};

const PALETTE = {
  w: { fill: "#fbfaf5", line: "#1b1d1f" },
  b: { fill: "#1f2225", line: "#f1efe6" },
} as const;

export function Piece({
  type,
  color,
  className,
  fill,
  line,
}: {
  type: PieceSymbol;
  color: Color;
  className?: string;
  /** Optional colour overrides (used by host avatars). */
  fill?: string;
  line?: string;
}) {
  const f = fill ?? PALETTE[color].fill;
  const l = line ?? PALETTE[color].line;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <g fill={l} stroke={l} strokeWidth={color === "w" ? 4.2 : 3.4} strokeLinejoin="round" strokeLinecap="round">
        {SHAPES[type]}
      </g>
      <g fill={f}>{SHAPES[type]}</g>
      <g stroke={l} color={l} strokeWidth={2.2} strokeLinecap="round" opacity={color === "w" ? 0.85 : 0.7}>
        {DETAILS[type]}
      </g>
    </svg>
  );
}
