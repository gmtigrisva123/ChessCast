"use client";

import type { Color } from "chess.js";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { CloudFog, Dices, Eye, Flame, RotateCcw, SkipForward, Sparkles, Volume2, VolumeX } from "lucide-react";
import { PIECE_VALUE } from "@/lib/chess/engine";
import { HOSTS } from "@/lib/hosts";
import { useHydrated } from "@/hooks/use-hydrated";
import { useMedia } from "@/hooks/use-media";
import { cn, formatClock, formatNum } from "@/lib/utils";
import { Board } from "../chess/board";
import { Button } from "../ui/button";
import { HostAvatar } from "../ui/host-avatar";
import { ChaosPanel, ChatPanel, ClipsPanel, FeedList, HostsBar, Panel } from "./panels";
import { useArena, type Arena } from "./use-arena";

type TabId = "hosts" | "chat" | "clips";

function Tabs({ tabs, value, onChange }: { tabs: { id: TabId; label: string }[]; value: TabId; onChange: (t: TabId) => void }) {
  return (
    <div role="tablist" aria-label="Arena panels" className="flex gap-1 border-b border-line p-1.5">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          type="button"
          id={`arena-tab-${t.id}`}
          aria-selected={value === t.id}
          aria-controls="arena-tabpanel"
          onClick={() => onChange(t.id)}
          className={cn("h-9 flex-1 rounded-lg text-[13.5px] font-medium transition-colors", value === t.id ? "bg-white/[0.09] text-fg" : "text-muted hover:bg-white/[0.04] hover:text-fg")}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function TabbedPanel({ a, tabs, initial, className }: { a: Arena; tabs: TabId[]; initial: TabId; className?: string }) {
  const [tab, setTab] = useState<TabId>(initial);
  const current = tabs.includes(tab) ? tab : tabs[0];
  const labels: Record<TabId, string> = { hosts: "Commentary", chat: "Chat", clips: "Clips" };
  return (
    <Panel className={className}>
      {tabs.length > 1 && <Tabs tabs={tabs.map((id) => ({ id, label: labels[id] }))} value={current} onChange={setTab} />}
      <div id="arena-tabpanel" role="tabpanel" aria-labelledby={`arena-tab-${current}`} className="flex min-h-0 flex-1 flex-col">
        {current === "hosts" && (
          <>
            <HostsBar speaking={a.speaking} />
            <FeedList feed={a.feed} />
          </>
        )}
        {current === "chat" && <ChatPanel a={a} />}
        {current === "clips" && <ClipsPanel />}
      </div>
    </Panel>
  );
}

function HypeMeter({ value, className }: { value: number; className?: string }) {
  const hot = value >= 70;
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span className={cn("eyebrow inline-flex items-center gap-1 text-[10.5px]", hot ? "text-live" : "text-muted")}>
        <Flame size={12} /> Hype
      </span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]" role="meter" aria-label="Hype" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
        <div className="h-full rounded-full transition-[width,background-color] duration-500 ease-out" style={{ width: `${value}%`, background: hot ? "var(--color-live)" : "var(--color-volt)" }} />
      </div>
      <span className="nums w-7 text-right font-mono text-[11.5px] text-muted">{Math.round(value)}</span>
    </div>
  );
}

function TopBar({ a }: { a: Arena }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-7 items-center gap-1.5 rounded-md bg-live-deep px-2 text-[11.5px] font-bold tracking-wide text-white">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" /> LIVE
        </span>
        <h1 className="nums font-display text-[19px] font-semibold tracking-[-0.02em]">
          {a.mode === "play" ? "You vs the bot" : `Game #${formatNum(a.gameNo)}`}
        </h1>
        <span className="nums hidden items-center gap-1.5 text-[13px] text-muted sm:inline-flex" title="Watching now">
          <Eye size={14} /> {formatNum(a.viewers)}
        </span>
      </div>

      <HypeMeter value={a.hype} className="order-last w-full sm:order-none sm:w-auto sm:min-w-44 sm:flex-1 lg:max-w-64" />

      <div className="ml-auto flex items-center gap-1.5">
        <div role="group" aria-label="Mode" className="flex rounded-full border border-line p-0.5">
          {(
            [
              ["watch", "Watch"],
              ["play", "Play"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={a.mode === id}
              onClick={() => a.mode !== id && a.setMode(id)}
              className={cn("h-8 rounded-full px-3.5 text-[13.5px] font-medium transition-colors", a.mode === id ? "bg-fg text-ink" : "text-muted hover:text-fg")}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={a.tts}
          aria-label={a.tts ? "Mute host voices" : "Turn on host voices"}
          title={a.tts ? "Host voices on" : "Host voices off"}
          onClick={() => {
            if (a.tts && typeof window !== "undefined") window.speechSynthesis?.cancel();
            a.setTts(!a.tts);
          }}
          className={cn("grid h-9 w-9 place-items-center rounded-full border transition-colors", a.tts ? "border-volt/60 bg-volt/10 text-volt" : "border-line text-muted hover:text-fg")}
        >
          {a.tts ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        <button
          type="button"
          onClick={() => a.newGame()}
          aria-label={a.mode === "play" ? "Restart game" : "Skip to next game"}
          title={a.mode === "play" ? "Restart game" : "Next game"}
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
        >
          {a.mode === "play" ? <RotateCcw size={15} /> : <SkipForward size={15} />}
        </button>
      </div>
    </div>
  );
}

function PlayerStrip({ a, color, lead }: { a: Arena; color: Color; lead: number }) {
  const p = a.players[color];
  const active = !a.game.over && a.game.turn === color && a.game.ply > 0;
  const ms = a.clocks[color];
  const low = ms < 20_000;
  const you = a.mode === "play" && color === "w";
  return (
    <div className="flex h-11 items-center gap-2.5">
      <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[12px] font-bold", color === "w" ? "bg-fg text-ink" : "border border-line-strong bg-ink text-fg")}>{p.name[0].toUpperCase()}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-[14.5px] font-semibold">{p.name}</span>
          {you && <span className="rounded bg-volt px-1 text-[9.5px] font-bold text-volt-ink">YOU</span>}
          {lead > 0 && <span className="nums text-[12px] font-medium text-muted">+{lead}</span>}
        </div>
        <div className="nums text-[11.5px] leading-none text-faint">
          {p.rating} · {you ? "White" : p.country}
        </div>
      </div>
      <div
        className={cn(
          "nums rounded-lg px-2.5 py-1 font-mono text-[17px] font-semibold tabular-nums transition-colors",
          active ? (low ? "bg-live-deep text-white" : "bg-fg text-ink") : "bg-white/[0.06] text-muted",
        )}
        aria-label={`${p.name} clock ${formatClock(ms)}`}
      >
        {formatClock(ms)}
      </div>
    </div>
  );
}

function EvalBar({ cp }: { cp: number }) {
  const white = 50 + 50 * Math.tanh(cp / 500);
  return (
    <div className="relative hidden w-2 shrink-0 overflow-hidden rounded-full bg-[#1f2225] sm:block" role="meter" aria-label="Evaluation" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(white)}>
      <div className="absolute inset-x-0 bottom-0 bg-fg transition-[height] duration-700 ease-out" style={{ height: `${white}%` }} />
    </div>
  );
}

function StatusLine({ a, caption }: { a: Arena; caption: boolean }) {
  const g = a.game;
  const chips: { icon: React.ReactNode; label: string; color: string }[] = [];
  if (g.fog.left > 0) chips.push({ icon: <CloudFog size={13} />, label: `Fog · ${g.fog.left} moves`, color: "#8fd3ff" });
  if (g.forcedRandom) chips.push({ icon: <Dices size={13} />, label: "Random move armed", color: "#b8a4ff" });
  if (g.spotlight) chips.push({ icon: <Sparkles size={13} />, label: "Spotlight on", color: "#ffd166" });
  const last = caption ? [...a.feed].reverse().find((f) => f.host) : undefined;

  return (
    <div className="flex min-h-11 items-center gap-2 overflow-hidden rounded-xl bg-white/[0.03] px-2.5 py-1.5" aria-live="polite">
      {chips.map((c) => (
        <span key={c.label} className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[11.5px] font-semibold" style={{ color: c.color, background: `color-mix(in srgb, ${c.color} 14%, transparent)` }}>
          {c.icon} {c.label}
        </span>
      ))}
      {last?.host ? (
        <p className="flex min-w-0 flex-1 items-center gap-2 text-[13.5px] leading-snug">
          <HostAvatar id={last.host} size={24} speaking={a.speaking === last.host} />
          <span className="line-clamp-2 min-w-0">
            <span className="font-semibold" style={{ color: HOSTS[last.host].color }}>
              {HOSTS[last.host].name.split(" ").slice(-1)}:
            </span>{" "}
            {last.text}
          </span>
        </p>
      ) : (
        chips.length === 0 && (
          <p className="px-1 text-[12.5px] text-faint">
            {a.mode === "play" && !g.over ? (g.turn === "w" ? "Your move — select a piece, then a highlighted square." : "The bot is thinking…") : "No Chaos Cards in play."}
          </p>
        )
      )}
    </div>
  );
}

function GameOver({ a }: { a: Arena }) {
  const over = a.game.over;
  if (!over) return null;
  const winner = over.winner ? a.players[over.winner].name : null;
  return (
    <div className="absolute inset-0 z-10 grid place-items-center rounded-xl bg-ink/70 p-4 backdrop-blur-[3px]" role="status">
      <div className="rise w-full max-w-xs rounded-2xl border border-line-strong bg-panel p-5 text-center shadow-pop">
        <div className="eyebrow text-faint">{over.reason}</div>
        <div className="display mt-3 text-[28px]">{winner ? `${winner} wins` : "It's a draw"}</div>
        <p className="mt-2 text-[13.5px] text-muted">{a.mode === "watch" ? "The next game starts in a few seconds." : "Good game. Fancy a rematch?"}</p>
        <Button size="sm" className="mt-4" onClick={() => a.newGame()}>
          {a.mode === "watch" ? "Next game now" : "Play again"}
        </Button>
      </div>
    </div>
  );
}

function Stage({ a, caption }: { a: Arena; caption: boolean }) {
  const lead = useMemo(() => {
    let w = 0;
    let b = 0;
    for (const p of Object.values(a.game.pieces)) {
      if (p.color === "w") w += PIECE_VALUE[p.type];
      else b += PIECE_VALUE[p.type];
    }
    return Math.round((w - b) / 100);
  }, [a.game.pieces]);

  return (
    <div className="mx-auto flex w-full max-w-[var(--board-max)] flex-col gap-2">
      <PlayerStrip a={a} color="b" lead={Math.max(0, -lead)} />
      <div className="flex gap-2.5">
        <EvalBar cp={a.game.evalCp} />
        <div className="relative min-w-0 flex-1">
          <Board
            pieces={a.game.pieces}
            last={a.game.last}
            check={a.game.check}
            selected={a.selected}
            targets={a.targets}
            fog={a.game.fog.squares}
            flash={a.flash}
            flashColor={a.flashColor}
            shake={a.shake}
            onSquare={a.mode === "play" && !a.game.over ? a.selectSquare : undefined}
            label={`Live board. ${a.players.w.name} (White) versus ${a.players.b.name} (Black).`}
          />
          <GameOver a={a} />
        </div>
      </div>
      <PlayerStrip a={a} color="w" lead={Math.max(0, lead)} />
      <StatusLine a={a} caption={caption} />
    </div>
  );
}

function ArenaLive() {
  // `/live?mode=play` opens straight into a game against the bot; later changes to the param switch modes too.
  const paramMode = useSearchParams().get("mode") === "play" ? "play" : "watch";
  const a = useArena(paramMode);
  const { setMode } = a;
  const seen = useRef(paramMode);
  useEffect(() => {
    if (seen.current === paramMode) return;
    seen.current = paramMode;
    setMode(paramMode);
  }, [paramMode, setMode]);
  const desktop = useMedia("(min-width: 1024px)");
  const wide = useMedia("(min-width: 1280px)");

  return (
    <div
      data-wide
      className="shell py-4 lg:py-5"
      style={
        {
          "--arena-h": "max(520px, calc(100dvh - 11.25rem))",
          "--board-max": desktop ? "max(320px, calc(var(--arena-h) - 10.25rem))" : "640px",
        } as React.CSSProperties
      }
    >
      <TopBar a={a} />

      <div className="mt-4 grid gap-4 *:min-w-0 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[300px_minmax(0,1fr)_340px] 2xl:grid-cols-[340px_minmax(0,1fr)_380px]">
        {wide && <TabbedPanel a={a} tabs={["hosts", "clips"]} initial="hosts" className="h-[var(--arena-h)]" />}

        <Stage a={a} caption={!desktop} />

        {desktop ? (
          <div className="flex h-[var(--arena-h)] min-h-0 flex-col gap-4">
            <ChaosPanel a={a} />
            <TabbedPanel a={a} tabs={wide ? ["chat"] : ["hosts", "chat", "clips"]} initial={wide ? "chat" : "hosts"} className="flex-1" />
          </div>
        ) : (
          <>
            <ChaosPanel a={a} />
            <TabbedPanel a={a} tabs={["hosts", "chat", "clips"]} initial="hosts" className="h-[26rem]" />
          </>
        )}
      </div>
    </div>
  );
}

function ArenaSkeleton() {
  return (
    <div data-wide className="shell py-4 lg:py-5" aria-busy="true" aria-label="Loading the Arena">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-white/[0.06]" />
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[300px_minmax(0,1fr)_340px] 2xl:grid-cols-[340px_minmax(0,1fr)_380px]">
        <div className="hidden h-[70dvh] animate-pulse rounded-2xl bg-white/[0.04] xl:block" />
        <div className="mx-auto aspect-square w-full max-w-[560px] animate-pulse rounded-xl bg-white/[0.06]" />
        <div className="hidden h-[70dvh] animate-pulse rounded-2xl bg-white/[0.04] lg:block" />
      </div>
    </div>
  );
}

/** The Arena is fully client-driven (random players, clocks, wallet), so it mounts after hydration. */
export function ArenaView() {
  const hydrated = useHydrated();
  if (!hydrated) return <ArenaSkeleton />;
  return (
    <Suspense fallback={<ArenaSkeleton />}>
      <ArenaLive />
    </Suspense>
  );
}
