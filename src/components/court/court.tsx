"use client";

import { useEffect, useState } from "react";
import { Check, Gavel, Scale } from "lucide-react";
import { rewardCourtVote } from "@/lib/account";
import { COURT_VOTE_REWARD } from "@/lib/catalog";
import { HOSTS, type HostId } from "@/lib/hosts";
import { useUI, useWallet, type Verdict } from "@/lib/store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn, formatNum } from "@/lib/utils";
import { FenBoard } from "../chess/board";
import { Coin } from "../ui/coin";
import { HostAvatar } from "../ui/host-avatar";

type Case = {
  id: string;
  no: string;
  title: string;
  accused: string;
  plaintiff: string;
  charge: string;
  prosecution: string;
  defense: string;
  fen: string;
  highlight: string[];
  penalty: string;
  base: { guilty: number; innocent: number };
};

// Case ids must stay in sync with COURT_CASE_IDS in the catalog (the server pays rewards by id).
const CASES: Case[] = [
  {
    id: "c427",
    no: "0427",
    title: "Stalling a won position on purpose",
    accused: "knightmare.exe",
    plaintiff: "QueenSlayer",
    charge: "A full queen up, refused to mate and shuffled for 40 moves waiting for the opponent to flag.",
    prosecution: "Members of the jury, the accused stood at +18 and chose to torment his opponent for forty moves. This is not chess — this is calculated psychological warfare.",
    defense: "My client was simply… savoring the art. No rule forbids slow play. The clock is part of chess!",
    fen: "7k/5Q2/6K1/8/8/8/8/8 w - - 0 61",
    highlight: ["f7", "g6"],
    penalty: "Play the next game without a queen, live on stream.",
    base: { guilty: 1284, innocent: 611 },
  },
  {
    id: "c431",
    no: "0431",
    title: "Celebrating an opponent's blunder",
    accused: "pawnstorm_23",
    plaintiff: "BishopBandit",
    charge: "Typed “EZ” in chat the moment the opponent hung their queen.",
    prosecution: "Two letters. E. Z. Two letters that destroyed the sporting spirit of an entire community. I request the maximum sentence.",
    defense: "A typo. My client meant “EZ… to see why that was a brilliant game”, but the Wi-Fi ate the rest.",
    fen: "r1b1k2r/pppp1ppp/2n2n2/2b1p3/2B1P2q/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 6",
    highlight: ["h4", "f3"],
    penalty: "Display name changed to “I Am Sorry” for 24 hours.",
    base: { guilty: 902, innocent: 877 },
  },
  {
    id: "c436",
    no: "0436",
    title: "Suspected of being carried by Chaos Cards",
    accused: "EnPassantEm",
    plaintiff: "The community",
    charge: "Won three straight games because viewers threw Piece Swap right before the opponent delivered mate.",
    prosecution: "Three times. Three Piece Swaps. Three perfect moments. I do not believe in coincidence — I believe in statistics.",
    defense: "My client does not control the crowd. If the crowd loves my client, the only crime here is charisma.",
    fen: "r3k2r/ppp2ppp/2n5/3qp3/1b1P4/2N2N2/PPP2PPP/R2QKB1R w KQkq - 0 9",
    highlight: ["b4", "c3"],
    penalty: "One week without receiving any helpful Chaos Card.",
    base: { guilty: 455, innocent: 1310 },
  },
];

function Statement({ host, role, text, align = "left" }: { host: HostId; role: string; text: string; align?: "left" | "right" }) {
  const h = HOSTS[host];
  return (
    <figure className={cn("flex gap-3", align === "right" && "flex-row-reverse")}>
      <HostAvatar id={host} size={40} className="mt-0.5" />
      <div className={cn("min-w-0 max-w-[88%] rounded-2xl border border-line bg-white/[0.035] px-4 py-3", align === "right" ? "rounded-tr-md" : "rounded-tl-md")}>
        <figcaption className="text-[12.5px]">
          <span className="font-semibold" style={{ color: h.color }}>
            {h.name}
          </span>
          <span className="text-faint"> · {role}</span>
        </figcaption>
        <blockquote className="mt-1 text-[15px] leading-relaxed">{text}</blockquote>
      </div>
    </figure>
  );
}

function Jury({ c }: { c: Case }) {
  const hydrated = useHydrated();
  const votes = useWallet((s) => s.courtVotes);
  const mine = hydrated ? votes[c.id] : undefined;
  const toast = useUI((s) => s.toast);
  // The public tally keeps drifting upward while the case is open.
  const [extra, setExtra] = useState({ guilty: 0, innocent: 0 });
  useEffect(() => {
    setExtra({ guilty: 0, innocent: 0 });
    const share = c.base.guilty / (c.base.guilty + c.base.innocent);
    const t = setInterval(() => setExtra((v) => ({ guilty: v.guilty + Math.round(Math.random() * 8 * share), innocent: v.innocent + Math.round(Math.random() * 8 * (1 - share)) })), 2200);
    return () => clearInterval(t);
  }, [c]);

  const g = c.base.guilty + extra.guilty + (mine === "guilty" ? 1 : 0);
  const i = c.base.innocent + extra.innocent + (mine === "innocent" ? 1 : 0);
  const pct = Math.round((g / (g + i)) * 100);

  const cast = (v: Verdict) => {
    const w = useWallet.getState();
    const first = !w.courtVotes[c.id];
    w.vote(c.id, v);
    if (first) {
      w.credit(COURT_VOTE_REWARD);
      rewardCourtVote(c.id);
    }
    toast({ title: `You voted ${v}`, body: first ? `+${COURT_VOTE_REWARD} coins for jury duty.` : "Your vote was updated.", tone: "success" });
  };

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold">
          <Scale size={17} className="text-volt" /> The jury
        </h3>
        <span className="nums font-mono text-[12px] text-faint">{formatNum(g + i)} votes</span>
      </div>

      <div className="mt-5" role="img" aria-label={`${pct}% guilty, ${100 - pct}% innocent`}>
        <div className="flex h-3 overflow-hidden rounded-full bg-ice/70">
          <span className="h-full rounded-r-full bg-live transition-[width] duration-700 ease-out-expo" style={{ width: `${pct}%` }} />
        </div>
        <div className="nums mt-2.5 flex justify-between text-[13px] font-medium">
          <span className="text-live">Guilty {pct}%</span>
          <span className="text-ice">Innocent {100 - pct}%</span>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="text-[13.5px] text-muted">{mine ? "Your verdict — you can still change it." : "Your verdict"}</legend>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          {(
            [
              ["guilty", "Guilty", "var(--color-live)"],
              ["innocent", "Innocent", "var(--color-ice)"],
            ] as const
          ).map(([v, label, color]) => {
            const on = mine === v;
            return (
              <button
                key={v}
                type="button"
                aria-pressed={on}
                onClick={() => cast(v)}
                className={cn("inline-flex h-12 items-center justify-center gap-2 rounded-xl border text-[15px] font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.97]", !on && "border-line hover:border-line-strong hover:bg-white/[0.05]")}
                style={on ? { borderColor: color, background: `color-mix(in srgb, ${color} 16%, transparent)`, color } : undefined}
              >
                {on && <Check size={16} strokeWidth={2.6} />}
                {label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <p className="mt-4 flex items-center gap-2 text-[13px] text-faint">
        <Coin className="h-3.5 w-3.5" />
        {mine ? `You earned ${COURT_VOTE_REWARD} coins for this case.` : `Jury duty pays ${COURT_VOTE_REWARD} coins per case.`}
      </p>
    </div>
  );
}

export function Courtroom() {
  const [index, setIndex] = useState(0);
  const hydrated = useHydrated();
  const votes = useWallet((s) => s.courtVotes);
  const c = CASES[index];

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
      {/* Docket */}
      <div role="tablist" aria-label="Open cases" aria-orientation="vertical" className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {CASES.map((k, i) => {
          const on = i === index;
          const voted = hydrated && Boolean(votes[k.id]);
          return (
            <button
              key={k.id}
              role="tab"
              type="button"
              id={`case-tab-${k.id}`}
              aria-selected={on}
              aria-controls="case-panel"
              onClick={() => setIndex(i)}
              className={cn(
                "w-[240px] shrink-0 rounded-2xl border p-4 text-left transition-[border-color,background-color] duration-200 lg:w-auto",
                on ? "border-volt/60 bg-volt/[0.06]" : "border-line bg-white/[0.02] hover:border-line-strong hover:bg-white/[0.04]",
              )}
            >
              <span className="flex items-center justify-between">
                <span className="nums font-mono text-[12px] text-faint">Case #{k.no}</span>
                {voted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] text-muted">
                    <Check size={11} /> Voted
                  </span>
                )}
              </span>
              <span className="mt-2 block text-[15px] font-semibold leading-snug">{k.title}</span>
              <span className="mt-1.5 block truncate text-[13px] text-muted">vs {k.accused}</span>
            </button>
          );
        })}
      </div>

      {/* Case room */}
      <div id="case-panel" role="tabpanel" aria-labelledby={`case-tab-${c.id}`} key={c.id} className="rise grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="card p-5 sm:p-7">
          <ul className="flex flex-wrap gap-2 text-[12.5px] text-muted">
            <li className="nums rounded-full border border-line px-2.5 py-1 font-mono">#{c.no}</li>
            <li className="rounded-full border border-line px-2.5 py-1">
              Accused: <span className="text-fg">{c.accused}</span>
            </li>
            <li className="rounded-full border border-line px-2.5 py-1">
              Plaintiff: <span className="text-fg">{c.plaintiff}</span>
            </li>
          </ul>
          <h2 className="display mt-5 text-[clamp(1.7rem,3.2vw,2.4rem)]">{c.title}</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">{c.charge}</p>

          <div className="mt-7 space-y-4">
            <Statement host="zugzwang" role="Prosecutor" text={c.prosecution} />
            <Statement host="blunder" role="Defence (reluctantly)" text={c.defense} align="right" />
          </div>

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-ink/50 px-4 py-3.5">
            <Gavel size={18} className="mt-0.5 shrink-0 text-amber" />
            <p className="text-[14.5px] leading-relaxed">
              <span className="font-semibold">If found guilty:</span> <span className="text-muted">{c.penalty}</span>
            </p>
          </div>
        </div>

        <div className="grid content-start gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <div className="card p-5">
            <div className="eyebrow text-faint">Exhibit A</div>
            <FenBoard fen={c.fen} highlight={c.highlight} className="mt-3.5 rounded-xl" label={`Position from case ${c.no}`} />
          </div>
          <Jury c={c} />
        </div>
      </div>
    </div>
  );
}
