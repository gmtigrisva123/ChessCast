"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

const SNIPPET = `import { ChessCast } from "@chesscast/sdk";

const cc = new ChessCast({ apiKey: process.env.CHESSCAST_KEY });

// Attach AI hosts to one of your games
const show = await cc.shows.create({
  gameId: "your-game-123",
  hosts: ["gambit", "zugzwang"],
  language: "en",
});

show.on("commentary", (line) => overlay.say(line));
show.on("chaos.played", (card) => board.apply(card));`;

type Token = { text: string; cls?: string };

/** Tiny tokenizer for the sample — strings, keywords, comments and method calls only. */
function tokenize(line: string): Token[] {
  if (line.trim().startsWith("//")) return [{ text: line, cls: "text-faint" }];
  const out: Token[] = [];
  const re = /("[^"]*")|\b(import|from|const|await|new)\b|\b(on|create)(?=\()/g;
  let last = 0;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    if (m.index > last) out.push({ text: line.slice(last, m.index) });
    out.push({ text: m[0], cls: m[1] ? "text-volt" : m[2] ? "text-violet" : "text-amber" });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ text: line.slice(last) });
  return out;
}

export function CodeWindow() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="overflow-hidden rounded-3xl border border-line-strong bg-raise shadow-pop">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
          <span className="h-3 w-3 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[12px] text-faint">show.ts</span>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard?.writeText(SNIPPET);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          }}
          className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 font-mono text-[12px] text-muted hover:text-fg"
          aria-live="polite"
        >
          {copied ? <Check size={13} className="text-volt" /> : <Copy size={13} />} {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.8] sm:text-[13px]" tabIndex={0} aria-label="Code sample: attach AI hosts to a game">
        <code>
          {SNIPPET.split("\n").map((line, i) => (
            <span key={i} className="block whitespace-pre">
              <span className="mr-4 inline-block w-4 select-none text-right text-faint" aria-hidden="true">
                {i + 1}
              </span>
              {tokenize(line).map((t, j) => (
                <span key={j} className={t.cls ?? "text-fg/85"}>
                  {t.text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>
      <div className="border-t border-line px-5 py-3 font-mono text-[12px] text-faint">API preview — request early access below</div>
    </div>
  );
}

const EVENTS: [string, string][] = [
  ["commentary.line", "gambit: “ROOK SACRIFICE! NOBODY CAN STOP THIS!”"],
  ["chaos.played", "fog · by viewer_2841 · 50 coins"],
  ["clip.ready", "clip_9f2a · 0:15 · 9:16"],
  ["court.verdict", "case_0427 · guilty 68%"],
  ["royale.eliminated", "round 3 · KnightPro89"],
  ["commentary.line", "zugzwang: “−2.4. Exactly as predicted.”"],
];

export function EventStream() {
  const [items, setItems] = useState<{ k: number; e: [string, string]; t: string }[]>([]);
  useEffect(() => {
    let k = 0;
    const push = () => {
      const t = new Date().toLocaleTimeString("en-US", { hour12: false });
      setItems((s) => [{ k, e: EVENTS[k % EVENTS.length], t }, ...s].slice(0, 6));
      k += 1;
    };
    push();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < 4; i++) push();
      return;
    }
    const id = setInterval(push, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-[348px] overflow-hidden rounded-3xl border border-line-strong bg-raise p-4 font-mono text-[12.5px] shadow-pop" aria-hidden="true">
      <div className="mb-3 flex items-center gap-2 px-1 text-faint">
        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-volt" /> webhook · POST /your-endpoint
      </div>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={it.k} className={cn("rise flex items-start gap-3 rounded-xl px-3 py-2.5", i === 0 ? "bg-white/[0.07]" : "bg-white/[0.03]")}>
            <span className="nums shrink-0 text-muted">{it.t}</span>
            <span className="shrink-0 text-volt">{it.e[0]}</span>
            <span className="truncate text-muted">{it.e[1]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
