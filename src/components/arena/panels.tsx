"use client";

import type { Color } from "chess.js";
import { useEffect, useRef, useState } from "react";
import { Film, Send, Sparkles, Trash2, Zap } from "lucide-react";
import { CHAOS_CARDS, TIP_PRESETS, type ChaosCardId } from "@/lib/catalog";
import { HOSTS, HOST_IDS } from "@/lib/hosts";
import { useUI, useWallet } from "@/lib/store";
import { cn, formatNum, timeAgo } from "@/lib/utils";
import { Button } from "../ui/button";
import { ChaosIcon } from "../ui/chaos-card";
import { Coin } from "../ui/coin";
import { HostAvatar, VoiceBars } from "../ui/host-avatar";
import type { Arena } from "./use-arena";

/** Keeps a scroll container pinned to the bottom unless the reader has scrolled up. */
function useStickToBottom<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T>(null);
  const stuck = useRef(true);
  useEffect(() => {
    const el = ref.current;
    if (el && stuck.current) el.scrollTop = el.scrollHeight;
  }, [dep]);
  const onScroll = () => {
    const el = ref.current;
    if (el) stuck.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
  };
  return { ref, onScroll };
}

export function Panel({ className, children, label }: { className?: string; children: React.ReactNode; label?: string }) {
  return (
    <section aria-label={label} className={cn("flex min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-raise", className)}>
      {children}
    </section>
  );
}

/* ── Commentary ─────────────────────────────────────────────────────────── */

export function HostsBar({ speaking }: { speaking: Arena["speaking"] }) {
  return (
    <div className="grid grid-cols-3 gap-1 border-b border-line p-2">
      {HOST_IDS.map((id) => {
        const h = HOSTS[id];
        const on = speaking === id;
        return (
          <div key={id} className={cn("flex min-w-0 flex-col items-center gap-1.5 rounded-xl px-1 py-2 transition-colors duration-300", on && "bg-white/[0.06]")}>
            <HostAvatar id={id} size={34} speaking={on} />
            <div className="flex h-4 items-center gap-1.5">
              <span className="truncate text-[12px] font-semibold leading-none" style={{ color: h.color }}>
                {h.name.split(" ").slice(-1)}
              </span>
              {on && <VoiceBars color={h.color} className="h-2.5" />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FeedList({ feed }: { feed: Arena["feed"] }) {
  const { ref, onScroll } = useStickToBottom<HTMLDivElement>(feed.length);
  return (
    <div ref={ref} onScroll={onScroll} role="log" aria-label="Commentary" aria-live="off" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3.5">
      {feed.map((f) => {
        if (!f.host) {
          return (
            <div key={f.id} className="flex items-center gap-3 py-0.5 text-[12px] text-faint">
              <span className="h-px flex-1 bg-line" />
              <span className="max-w-[80%] text-center font-mono leading-snug">{f.text}</span>
              <span className="h-px flex-1 bg-line" />
            </div>
          );
        }
        const h = HOSTS[f.host];
        return (
          <div key={f.id} className="rise flex gap-2.5">
            <HostAvatar id={f.host} size={28} className="mt-0.5" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[12px]">
                <span className="font-semibold" style={{ color: h.color }}>
                  {h.name}
                </span>
                {f.kind === "ai" && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-volt/15 px-1.5 py-px text-[10px] font-semibold text-volt">
                    <Sparkles size={9} /> live AI
                  </span>
                )}
                {f.kind === "chaos" && <Zap size={11} className="text-violet" />}
                {f.kind === "tip" && <Coin className="h-3 w-3" />}
              </div>
              <p className="mt-0.5 text-[14.5px] leading-snug text-fg/95">{f.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Chat + tips ────────────────────────────────────────────────────────── */

const BADGE: Record<string, { label: string; cls: string }> = {
  pro: { label: "PRO", cls: "bg-ice/20 text-ice" },
  lord: { label: "LORD", cls: "bg-rose/20 text-rose" },
  mod: { label: "MOD", cls: "bg-mint/20 text-mint" },
  you: { label: "YOU", cls: "bg-volt text-volt-ink" },
};

function TipComposer({ a, onDone }: { a: Arena; onDone: () => void }) {
  const [amount, setAmount] = useState<number>(TIP_PRESETS[1]);
  const [target, setTarget] = useState<Color>("b");
  const [request, setRequest] = useState("");
  return (
    <form
      className="border-t border-line bg-panel p-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (a.tip(amount, target, request)) {
          setRequest("");
          onDone();
        }
      }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">Tip MC Blunder for a roast</span>
        <button type="button" onClick={onDone} className="text-[12.5px] text-faint hover:text-fg">
          Cancel
        </button>
      </div>
      <fieldset className="mt-2.5">
        <legend className="sr-only">Who gets roasted</legend>
        <div className="grid grid-cols-2 gap-1.5">
          {(["w", "b"] as const).map((c) => (
            <label key={c} className={cn("flex h-9 items-center justify-center gap-2 rounded-lg border px-2 text-[13px] transition-colors", target === c ? "border-volt bg-volt/10 text-fg" : "border-line text-muted hover:border-line-strong")}>
              <input type="radio" name="tip-target" className="sr-only" checked={target === c} onChange={() => setTarget(c)} />
              <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full border", c === "w" ? "border-transparent bg-fg" : "border-fg/50 bg-ink")} />
              <span className="truncate">{a.players[c].name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-2">
        <legend className="sr-only">Tip amount</legend>
        <div className="grid grid-cols-4 gap-1.5">
          {TIP_PRESETS.map((n) => (
            <label key={n} className={cn("nums flex h-9 items-center justify-center gap-1 rounded-lg border text-[13px] font-medium transition-colors", amount === n ? "border-volt bg-volt/10 text-fg" : "border-line text-muted hover:border-line-strong")}>
              <input type="radio" name="tip-amount" className="sr-only" checked={amount === n} onChange={() => setAmount(n)} />
              <Coin className="h-3.5 w-3.5" /> {n}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-2 flex gap-1.5">
        <input
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          maxLength={80}
          placeholder="Roast request (optional)"
          aria-label="Roast request"
          className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-white/[0.04] px-3 text-[14px] placeholder:text-faint focus:border-volt focus:outline-none"
        />
        <Button type="submit" size="sm" className="h-10">
          Tip {amount}
        </Button>
      </div>
    </form>
  );
}

export function ChatPanel({ a }: { a: Arena }) {
  const { ref, onScroll } = useStickToBottom<HTMLDivElement>(a.chat.length);
  const [text, setText] = useState("");
  const [tipping, setTipping] = useState(false);
  return (
    <>
      <div ref={ref} onScroll={onScroll} role="log" aria-label="Chat" aria-live="off" className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-3.5 py-3">
        {a.chat.map((m) => (
          <p key={m.id} className={cn("text-[13.5px] leading-snug", m.tip && "rounded-lg border border-volt/30 bg-volt/[0.07] px-2.5 py-1.5")}>
            {m.badge && <span className={cn("mr-1.5 inline-block rounded px-1 py-px align-[1px] text-[9.5px] font-bold tracking-wide", BADGE[m.badge].cls)}>{BADGE[m.badge].label}</span>}
            <span className="font-semibold" style={{ color: m.color }}>
              {m.user}
            </span>
            {m.tip && (
              <span className="nums ml-1.5 inline-flex items-center gap-1 align-[-1px] text-[12px] font-semibold text-volt">
                <Coin className="h-3 w-3" />
                {m.tip}
              </span>
            )}
            <span className="text-muted"> {m.text}</span>
          </p>
        ))}
      </div>
      {tipping ? (
        <TipComposer a={a} onDone={() => setTipping(false)} />
      ) : (
        <form
          className="flex items-center gap-1.5 border-t border-line p-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            a.sendChat(text);
            setText("");
          }}
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={140}
            placeholder="Say something…"
            aria-label="Chat message"
            enterKeyHint="send"
            className="h-10 min-w-0 flex-1 rounded-full border border-line bg-white/[0.04] px-4 text-[14px] placeholder:text-faint focus:border-volt focus:outline-none"
          />
          <button type="button" onClick={() => setTipping(true)} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-medium text-fg transition-colors hover:border-volt/60 hover:bg-volt/10">
            <Coin /> Tip
          </button>
          <button type="submit" aria-label="Send message" disabled={!text.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg text-ink transition-opacity disabled:opacity-30">
            <Send size={15} />
          </button>
        </form>
      )}
    </>
  );
}

/* ── Clips ──────────────────────────────────────────────────────────────── */

export function ClipsPanel() {
  const clips = useWallet((s) => s.clips);
  const removeClip = useWallet((s) => s.removeClip);
  if (clips.length === 0) {
    return (
      <div className="grid flex-1 place-items-center p-6 text-center">
        <div>
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-white/[0.06] text-muted">
            <Film size={19} />
          </span>
          <p className="mt-3 text-[15px] font-medium">No clips yet</p>
          <p className="mx-auto mt-1 max-w-[240px] text-[13.5px] text-faint">When the hype spikes — a blunder, a queen falls, checkmate — the moment is clipped here automatically.</p>
        </div>
      </div>
    );
  }
  return (
    <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-3">
      {clips.map((c) => (
        <li key={c.id} className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-3 py-2.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.06] font-mono text-[11px] font-semibold text-volt">{c.san}</span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium">{c.title}</div>
            <div className="text-[12px] text-faint">
              {c.host} · {timeAgo(c.createdAt)}
            </div>
          </div>
          <button type="button" onClick={() => removeClip(c.id)} aria-label={`Delete clip: ${c.title}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-faint hover:bg-white/[0.08] hover:text-live">
            <Trash2 size={14} />
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ── Chaos Cards ────────────────────────────────────────────────────────── */

/**
 * Two-step by design: picking a card shows what it does and what it costs;
 * a second, explicit press spends the coins. No accidental purchases on touch screens.
 */
export function ChaosPanel({ a, className }: { a: Arena; className?: string }) {
  const [picked, setPicked] = useState<ChaosCardId | null>(null);
  const coins = useWallet((s) => s.coins);
  const openWallet = useUI((s) => s.setWalletOpen);
  const card = CHAOS_CARDS.find((c) => c.id === picked) ?? null;
  const cost = card ? a.cardCost(card.id) : 0;
  const over = Boolean(a.game.over);

  return (
    <section aria-label="Chaos Cards" className={cn("rounded-2xl border border-line bg-raise p-3", className)}>
      <div className="flex items-center justify-between px-0.5">
        <h2 className="eyebrow text-muted">Chaos Cards</h2>
        <button type="button" onClick={() => openWallet(true)} className="nums inline-flex items-center gap-1.5 rounded-full px-1.5 py-0.5 text-[12.5px] font-semibold text-fg hover:bg-white/[0.08]" aria-label={`${formatNum(coins)} coins. Open wallet`}>
          <Coin className="h-3.5 w-3.5" /> {formatNum(coins)}
        </button>
      </div>

      <div className="no-scrollbar -mx-3 mt-2.5 flex gap-2 overflow-x-auto px-3 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
        {CHAOS_CARDS.map((c) => {
          const on = picked === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              disabled={over}
              onClick={() => setPicked(on ? null : c.id)}
              className={cn(
                "group relative flex w-[104px] shrink-0 flex-col items-start gap-2 rounded-xl border p-2.5 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.97] disabled:opacity-40 lg:w-auto",
                on ? "bg-white/[0.07]" : "border-line bg-white/[0.02] hover:border-line-strong hover:bg-white/[0.05]",
              )}
              style={on ? { borderColor: c.accent } : undefined}
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg transition-transform duration-200 group-hover:scale-110" style={{ background: `color-mix(in srgb, ${c.accent} 16%, transparent)`, color: c.accent }}>
                <ChaosIcon id={c.id} size={16} />
              </span>
              <span className="w-full">
                <span className="block truncate text-[12.5px] font-semibold leading-tight">{c.name}</span>
                <span className="nums mt-1 flex items-center gap-1 text-[12px] text-muted">
                  <Coin className="h-3 w-3" /> {a.cardCost(c.id)}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 min-h-[52px] rounded-xl bg-white/[0.03] p-2.5" aria-live="polite">
        {card ? (
          <div className="flex items-center gap-3">
            <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-muted">
              {card.description} <span className="whitespace-nowrap text-faint">· {card.durationLabel}</span>
            </p>
            <Button
              size="sm"
              className="h-9 shrink-0"
              onClick={() => {
                if (a.playCard(card.id)) setPicked(null);
              }}
            >
              Throw <Coin className="h-3.5 w-3.5" /> {cost}
            </Button>
          </div>
        ) : (
          <p className="flex min-h-8 items-center text-[12.5px] leading-snug text-faint">{over ? "Cards open again when the next game starts." : "Pick a card to see what it does. You only pay when you throw it."}</p>
        )}
      </div>
    </section>
  );
}
