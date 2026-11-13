"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Crown, Play, RotateCcw, Ticket } from "lucide-react";
import { useUI, useWallet } from "@/lib/store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn, pick } from "@/lib/utils";
import { Button } from "../ui/button";

/* ── Countdown + seat ───────────────────────────────────────────────────── */

function nextSaturday() {
  const d = new Date();
  const add = (6 - d.getDay() + 7) % 7 || 7;
  d.setDate(d.getDate() + add);
  d.setHours(20, 0, 0, 0);
  return d.getTime();
}

export function SeasonCard() {
  const hydrated = useHydrated();
  const registered = useWallet((s) => s.royaleRegistered);
  const register = useWallet((s) => s.registerRoyale);
  const username = useWallet((s) => s.username);
  const toast = useUI((s) => s.toast);
  const target = useMemo(() => nextSaturday(), []);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const diff = Math.max(0, target - (now ?? target));
  const parts: [string, number][] = [
    ["days", Math.floor(diff / 86_400_000)],
    ["hours", Math.floor(diff / 3_600_000) % 24],
    ["min", Math.floor(diff / 60_000) % 60],
    ["sec", Math.floor(diff / 1000) % 60],
  ];
  const reserved = hydrated && registered;

  return (
    <div className="card p-6 sm:p-7">
      <div className="flex items-center justify-between">
        <span className="eyebrow text-faint">Next season</span>
        <span className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[12px] text-muted">Saturday · 8:00 PM</span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2" role="timer" aria-label="Time until the next season">
        {parts.map(([label, v]) => (
          <div key={label} className="rounded-2xl border border-line bg-ink/50 py-3.5 text-center">
            <div className="nums font-display text-[34px] font-bold leading-none tracking-[-0.03em] sm:text-[40px]">{now === null ? "––" : String(v).padStart(2, "0")}</div>
            <div className="mt-1.5 text-[11.5px] text-faint">{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-5">
        {reserved ? (
          <div className="flex items-center gap-3 rounded-2xl border border-volt/40 bg-volt/[0.08] px-4 py-3.5" role="status">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-volt text-volt-ink">
              <Check size={18} strokeWidth={2.6} />
            </span>
            <div className="min-w-0">
              <div className="text-[15px] font-semibold">Seat reserved</div>
              <div className="truncate text-[13.5px] text-muted">@{username} — see you Saturday.</div>
            </div>
          </div>
        ) : (
          <Button
            size="lg"
            className="w-full"
            onClick={() => {
              register();
              toast({ title: "Seat reserved", body: "You're in for Saturday's Royale.", tone: "success" });
            }}
          >
            <Ticket size={18} /> Reserve my seat — free
          </Button>
        )}
        <p className="mt-3 text-center text-[12.5px] text-faint">100 seats per season. No coins needed to enter.</p>
      </div>
    </div>
  );
}

/* ── Simulation ─────────────────────────────────────────────────────────── */

const PREFIX = ["Pawn", "Knight", "Rook", "Queen", "King", "Bishop", "Gambit", "Blitz", "Castle", "Fork"];
const SUFFIX = ["Storm", "Lord", "Ace", "Rush", "Byte", "Nova", "Pro", "Chill", "Boom", "Ninja"];
const ROUNDS = [100, 50, 25, 13, 7, 4, 2, 1];
const QUIPS = ["{a} sends {b} off the stage.", "{b} is out — {a} moves on.", "A fateful Chaos Card: {b} falls to {a}.", "{a} mates {b} in {n} moves.", "{b} flags. The clock waits for nobody."];

type Seat = { id: number; name: string; rating: number };

// Deterministic field so the server and the first client render agree.
const FIELD: Seat[] = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  name: `${PREFIX[i % 10]}${SUFFIX[(i * 7 + Math.floor(i / 10)) % 10]}${10 + ((i * 37) % 90)}`,
  rating: 1100 + ((i * 271) % 900),
}));
const MY_SEAT = 37;

const ALL = FIELD.map((s) => s.id);

export function RoyaleSim() {
  const hydrated = useHydrated();
  const registered = useWallet((s) => s.royaleRegistered);
  const username = useWallet((s) => s.username);
  const me = hydrated && registered;
  const [alive, setAlive] = useState<number[]>(ALL);
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState<{ id: number; text: string }[]>([]);
  const logId = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  const nameOf = (id: number) => (me && id === MY_SEAT ? username : FIELD[id].name);
  const push = (lines: string[]) => setLog((l) => [...lines.map((text) => ({ id: logId.current++, text })), ...l].slice(0, 8));

  const step = (now: number[], r: number) => {
    const ids = [...now].sort(() => Math.random() - 0.5);
    const next: number[] = [];
    const lines: string[] = [];
    if (ids.length % 2) next.push(ids.pop()!);
    for (let i = 0; i < ids.length; i += 2) {
      const a = FIELD[ids[i]];
      const b = FIELD[ids[i + 1]];
      const pa = 1 / (1 + 10 ** ((b.rating - a.rating) / 400));
      const [w, l] = Math.random() < pa ? [a, b] : [b, a];
      next.push(w.id);
      if (lines.length < 2 || l.id === MY_SEAT) {
        lines.push(
          pick(QUIPS)
            .replace("{a}", nameOf(w.id))
            .replace("{b}", nameOf(l.id))
            .replace("{n}", String(14 + Math.floor(Math.random() * 30))),
        );
      }
    }
    setAlive(next);
    setRound(r + 1);
    if (next.length === 1) {
      push([`${nameOf(next[0])} takes the crown.`, ...lines]);
      setRunning(false);
      return;
    }
    push(lines);
    timer.current = setTimeout(() => step(next, r + 1), 1500);
  };

  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setAlive(ALL);
    setRound(0);
    setRunning(false);
    setLog([]);
  };
  const start = () => {
    reset();
    setRunning(true);
    timer.current = setTimeout(() => step(ALL, 0), 500);
  };

  const aliveSet = useMemo(() => new Set(alive), [alive]);
  const champion = alive.length === 1 ? alive[0] : null;

  return (
    <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="card p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="eyebrow text-faint">{round === 0 ? "Ready" : champion !== null ? "Final" : `Round ${round}`}</div>
            <div className="nums display mt-3 text-[52px]" aria-live="polite">
              {alive.length}
              <span className="text-faint">/100</span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" onClick={start} disabled={running}>
              <Play size={14} fill="currentColor" /> {round === 0 ? "Simulate a season" : "Run it again"}
            </Button>
            <Button size="sm" variant="secondary" onClick={reset} aria-label="Reset the simulation" disabled={round === 0}>
              <RotateCcw size={14} />
            </Button>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(20,minmax(0,1fr))]" role="img" aria-label={`${alive.length} of 100 players still standing`}>
          {FIELD.map((s) => {
            const on = aliveSet.has(s.id);
            const mine = me && s.id === MY_SEAT;
            const crown = champion === s.id;
            return (
              <span
                key={s.id}
                title={nameOf(s.id)}
                className={cn(
                  "grid aspect-square place-items-center rounded-[5px] transition-[background-color,transform,opacity] duration-500 ease-out-expo",
                  crown ? "scale-125 bg-volt text-volt-ink" : on ? (mine ? "bg-volt" : "bg-fg/80") : "scale-[0.6] bg-white/[0.07]",
                  mine && !on && "ring-1 ring-volt/60",
                )}
              >
                {crown && <Crown size={12} strokeWidth={2.6} />}
              </span>
            );
          })}
        </div>

        <ol className="mt-6 flex flex-wrap gap-1.5" aria-label="Rounds">
          {ROUNDS.map((n, i) => (
            <li
              key={n}
              className={cn(
                "nums rounded-full px-2.5 py-1 font-mono text-[11.5px] transition-colors",
                i === round ? "bg-volt text-volt-ink" : i < round ? "bg-white/[0.08] text-muted" : "border border-line text-faint",
              )}
            >
              {n}
            </li>
          ))}
        </ol>
        {me && <p className="mt-4 text-[13px] text-muted">The volt seat is yours, @{username}.</p>}
      </div>

      <div className="card flex min-h-[320px] flex-col p-5 sm:p-7">
        <div className="eyebrow text-faint">Arena feed</div>
        {log.length === 0 ? (
          <div className="grid flex-1 place-items-center text-center">
            <p className="max-w-[260px] text-[14.5px] leading-relaxed text-muted">Press “Simulate a season” to watch 100 players get cut down to one.</p>
          </div>
        ) : (
          <ul className="mt-4 space-y-2" aria-live="polite">
            {log.map((l, i) => (
              <li key={l.id} className={cn("rise rounded-xl border border-line px-3.5 py-2.5 text-[14px] leading-snug", i === 0 ? "bg-white/[0.06] text-fg" : "text-muted")}>
                {l.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
