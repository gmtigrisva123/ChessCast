"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Film, LogOut, Pencil, Receipt, Trash2 } from "lucide-react";
import { useAccount } from "@/lib/account";
import { COIN_PACKS, PLANS } from "@/lib/catalog";
import { useUI, useWallet } from "@/lib/store";
import { cn, formatMoney, formatNum, timeAgo } from "@/lib/utils";
import { Coin } from "../ui/coin";
import { Modal, ModalClose } from "../ui/modal";

function Username() {
  const username = useWallet((s) => s.username);
  const setUsername = useWallet((s) => s.setUsername);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(username);

  if (!editing) {
    return (
      <button
        type="button"
        onClick={() => {
          setDraft(username);
          setEditing(true);
        }}
        className="group inline-flex max-w-full items-center gap-1.5 rounded-md text-[14px] text-muted hover:text-fg"
        aria-label={`Display name: ${username}. Edit`}
      >
        <span className="truncate">@{username}</span>
        <Pencil size={12} className="shrink-0 opacity-60 group-hover:opacity-100" />
      </button>
    );
  }
  const save = () => {
    const v = draft.trim().replace(/[^\w.\-]/g, "").slice(0, 20);
    if (v.length >= 3) setUsername(v);
    setEditing(false);
  };
  return (
    <form
      className="flex items-center gap-1.5"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <input
        autoFocus
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        maxLength={20}
        aria-label="Display name"
        className="h-8 w-40 rounded-lg border border-line-strong bg-white/[0.06] px-2.5 text-[14px] focus:border-volt focus:outline-none"
      />
      <button type="submit" aria-label="Save name" className="grid h-8 w-8 place-items-center rounded-lg bg-volt text-volt-ink">
        <Check size={15} strokeWidth={2.6} />
      </button>
    </form>
  );
}

export function WalletDrawer() {
  const open = useUI((s) => s.walletOpen);
  const setOpen = useUI((s) => s.setWalletOpen);
  const openCheckout = useUI((s) => s.openCheckout);
  const { coins, plan, planRenewsAt, orders, clips, removeClip } = useWallet();
  const account = useAccount();
  const [tab, setTab] = useState<"clips" | "orders">("clips");
  const close = () => setOpen(false);
  const planInfo = PLANS.find((p) => p.id === plan) ?? PLANS[0];

  return (
    <Modal open={open} onClose={close} label="Wallet" variant="drawer">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em]">Wallet</h2>
        <ModalClose onClose={close} />
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain">
        {/* Balance */}
        <div className="p-5">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-elev p-5">
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-volt/15 blur-3xl" aria-hidden="true" />
            <div className="relative flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="eyebrow text-faint">Chaos Coins</div>
                <div className="nums mt-3 flex items-center gap-2.5 font-display text-[44px] font-bold leading-none tracking-[-0.03em]">
                  <Coin className="h-8 w-8" />
                  {formatNum(coins)}
                </div>
              </div>
              <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-semibold", plan === "free" ? "bg-white/[0.08] text-muted" : "bg-volt text-volt-ink")}>{planInfo.name}</span>
            </div>
            <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
              <Username />
              {planRenewsAt && plan !== "free" ? (
                <span className="shrink-0 text-[12.5px] text-faint">Renews {new Date(planRenewsAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
              ) : (
                <Link href="/pricing" onClick={close} className="shrink-0 text-[13px] font-medium text-volt hover:underline">
                  Upgrade
                </Link>
              )}
            </div>
          </div>

          {/* Account */}
          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-[13.5px]">
            {!account.enabled ? (
              <span className="text-muted">Guest wallet — saved in this browser.</span>
            ) : account.email !== null ? (
              <>
                <span className="min-w-0 truncate text-muted">
                  Signed in as <span className="text-fg">{account.email || "you"}</span>
                </span>
                <button type="button" onClick={() => account.signOut()} className="inline-flex shrink-0 items-center gap-1.5 text-muted hover:text-fg">
                  <LogOut size={14} /> Sign out
                </button>
              </>
            ) : (
              <>
                <span className="text-muted">Sign in to keep your coins on every device.</span>
                <Link href="/login" onClick={close} className="shrink-0 font-medium text-volt hover:underline">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Top up */}
        <section className="px-5 pb-5" aria-labelledby="topup-title">
          <h3 id="topup-title" className="eyebrow text-faint">
            Top up
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-2.5">
            {COIN_PACKS.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => openCheckout({ kind: "coin", id: p.id })}
                  className="group relative flex w-full flex-col rounded-2xl border border-line bg-white/[0.03] p-3.5 text-left transition-colors hover:border-volt/60 hover:bg-white/[0.06]"
                >
                  {p.tag && <span className="absolute right-2.5 top-2.5 rounded-full bg-volt/15 px-2 py-0.5 text-[10.5px] font-semibold text-volt">{p.tag}</span>}
                  <span className="text-[12.5px] text-faint">{p.name}</span>
                  <span className="nums mt-1.5 flex items-center gap-1.5 text-[19px] font-semibold">
                    <Coin /> {formatNum(p.coins)}
                  </span>
                  <span className="mt-0.5 h-4 text-[12px] text-volt">{p.bonus ? `+${p.bonus} bonus` : ""}</span>
                  <span className="mt-2.5 inline-flex h-8 items-center justify-center rounded-full bg-white/[0.08] text-[13.5px] font-semibold transition-colors group-hover:bg-volt group-hover:text-volt-ink">
                    {formatMoney(p.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] leading-relaxed text-faint">Coins are virtual entertainment items. They have no cash value and can never be used to bet.</p>
        </section>

        {/* Library */}
        <section className="border-t border-line px-5 py-5">
          <div role="tablist" aria-label="Library" className="inline-flex rounded-full border border-line p-1">
            {(
              [
                ["clips", "Clips", clips.length],
                ["orders", "Orders", orders.length],
              ] as const
            ).map(([id, label, n]) => (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={cn("h-8 rounded-full px-3.5 text-[13.5px] font-medium transition-colors", tab === id ? "bg-fg text-ink" : "text-muted hover:text-fg")}
              >
                {label} <span className="nums opacity-60">{n}</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" className="mt-4">
            {tab === "clips" &&
              (clips.length === 0 ? (
                <Empty icon={<Film size={18} />} title="No clips yet" body="Big moments in the Arena are clipped for you automatically." cta={{ href: "/live", label: "Open the Arena" }} onNavigate={close} />
              ) : (
                <ul className="space-y-2">
                  {clips.map((c) => (
                    <li key={c.id} className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] font-mono text-[11px] text-volt">{c.san}</span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-medium">{c.title}</div>
                        <div className="text-[12.5px] text-faint">
                          {c.host} · {timeAgo(c.createdAt)}
                        </div>
                      </div>
                      <button type="button" onClick={() => removeClip(c.id)} aria-label={`Delete clip: ${c.title}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-faint hover:bg-white/[0.08] hover:text-live">
                        <Trash2 size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              ))}
            {tab === "orders" &&
              (orders.length === 0 ? (
                <Empty icon={<Receipt size={18} />} title="No purchases yet" body="Coin packs and memberships you buy will be listed here." />
              ) : (
                <ul className="space-y-2">
                  {orders.map((o) => (
                    <li key={o.id} className="flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-3">
                      <div className="min-w-0">
                        <div className="truncate text-[14px] font-medium">{o.label}</div>
                        <div className="text-[12.5px] text-faint">
                          {new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          {o.provider === "demo" && " · demo"}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="nums text-[14px] font-medium">{formatMoney(o.amount)}</div>
                        {o.coins > 0 && <div className="nums text-[12.5px] text-volt">+{formatNum(o.coins)}</div>}
                      </div>
                    </li>
                  ))}
                </ul>
              ))}
          </div>
        </section>
      </div>
    </Modal>
  );
}

function Empty({ icon, title, body, cta, onNavigate }: { icon: React.ReactNode; title: string; body: string; cta?: { href: string; label: string }; onNavigate?: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-5 py-8 text-center">
      <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] text-muted">{icon}</span>
      <div className="mt-3 text-[15px] font-medium">{title}</div>
      <p className="mx-auto mt-1 max-w-[260px] text-[13.5px] text-faint">{body}</p>
      {cta && (
        <Link href={cta.href} onClick={onNavigate} className="mt-4 inline-block text-[13.5px] font-medium text-volt hover:underline">
          {cta.label}
        </Link>
      )}
    </div>
  );
}

