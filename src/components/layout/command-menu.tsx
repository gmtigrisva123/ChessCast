"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Coins, CornerDownLeft, Gavel, Handshake, LineChart, Radio, Search, Swords, Tag, Trophy, type LucideIcon } from "lucide-react";
import { useUI } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Modal } from "../ui/modal";

type Command = { id: string; label: string; hint: string; icon: LucideIcon; keywords?: string; run: (go: (href: string) => void) => void };

const COMMANDS: Command[] = [
  { id: "live", label: "Watch the Arena", hint: "Live game with AI hosts", icon: Radio, keywords: "live stream watch", run: (go) => go("/live") },
  { id: "play", label: "Play the bot", hint: "Take the white pieces", icon: Swords, keywords: "play game bot", run: (go) => go("/live?mode=play") },
  { id: "royale", label: "Chess Royale", hint: "100 players, one crown", icon: Trophy, keywords: "battle tournament", run: (go) => go("/royale") },
  { id: "court", label: "Chess Court", hint: "Vote on this week's cases", icon: Gavel, keywords: "jury vote case", run: (go) => go("/court") },
  { id: "pricing", label: "Pricing", hint: "Memberships and coin packs", icon: Tag, keywords: "plans price buy", run: (go) => go("/pricing") },
  { id: "wallet", label: "Open wallet", hint: "Balance, clips and orders", icon: Coins, keywords: "coins balance top up", run: () => useUI.getState().setWalletOpen(true) },
  { id: "partners", label: "Partners & API", hint: "Sponsorship and licensing", icon: Handshake, keywords: "b2b api sponsor", run: (go) => go("/partners") },
  { id: "investors", label: "Investors", hint: "Seed round", icon: LineChart, keywords: "invest deck", run: (go) => go("/investors") },
];

export function CommandMenu() {
  const open = useUI((s) => s.commandOpen);
  const setOpen = useUI((s) => s.setCommandOpen);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!useUI.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQ("");
      setIndex(0);
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return COMMANDS;
    return COMMANDS.filter((c) => `${c.label} ${c.hint} ${c.keywords ?? ""}`.toLowerCase().includes(s));
  }, [q]);

  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (c: Command) => {
    setOpen(false);
    c.run((href) => router.push(href));
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)} label="Command menu" variant="top" width={560}>
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search size={17} className="shrink-0 text-faint" />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setIndex((i) => Math.min(results.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setIndex((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && results[index]) {
              e.preventDefault();
              run(results[index]);
            }
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
          aria-label="Search pages and actions"
          placeholder="Where to?"
          className="h-14 w-full bg-transparent text-[16px] placeholder:text-faint focus:outline-none"
        />
        <kbd className="shrink-0 rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-faint">esc</kbd>
      </div>
      <ul ref={list} id="command-list" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-8 text-center text-[14.5px] text-muted">Nothing matches “{q}”.</li>}
        {results.map((c, i) => {
          const Icon = c.icon;
          const on = i === index;
          return (
            <li
              key={c.id}
              id={`cmd-${c.id}`}
              role="option"
              aria-selected={on}
              data-index={i}
              onMouseMove={() => setIndex(i)}
              onClick={() => run(c)}
              className={cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5", on && "bg-white/[0.08]")}
            >
              <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line", on ? "bg-volt text-volt-ink" : "text-muted")}>
                <Icon size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-medium">{c.label}</span>
                <span className="block truncate text-[13px] text-faint">{c.hint}</span>
              </span>
              {on && <CornerDownLeft size={14} className="shrink-0 text-faint" />}
            </li>
          );
        })}
      </ul>
    </Modal>
  );
}
