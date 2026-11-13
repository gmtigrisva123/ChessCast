"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PlanId } from "./catalog";
import { uid } from "./utils";

export type Order = {
  id: string;
  label: string;
  /** USD cents */
  amount: number;
  coins: number;
  createdAt: number;
  provider: "stripe" | "demo";
};

export type Clip = {
  id: string;
  title: string;
  san: string;
  host: string;
  createdAt: number;
  fen: string;
};

export type Verdict = "guilty" | "innocent";

type WalletState = {
  username: string;
  coins: number;
  plan: PlanId;
  planRenewsAt: number | null;
  orders: Order[];
  clips: Clip[];
  courtVotes: Record<string, Verdict>;
  royaleRegistered: boolean;
  processedSessions: string[];
  setUsername: (name: string) => void;
  spend: (amount: number) => boolean;
  credit: (amount: number) => void;
  purchase: (o: Omit<Order, "id" | "createdAt">, sessionId?: string) => boolean;
  setPlan: (plan: PlanId, cycle: "monthly" | "yearly") => void;
  addClip: (c: Omit<Clip, "id" | "createdAt">) => void;
  removeClip: (id: string) => void;
  vote: (caseId: string, v: Verdict) => void;
  registerRoyale: () => void;
};

/**
 * The browser wallet. For guests it is the source of truth; for signed-in users the server
 * wallet overwrites `coins` and `plan` (see `useAccount.refresh`).
 * The storage key and shape are stable so existing visitors keep their balance.
 */
export const useWallet = create<WalletState>()(
  persist(
    (set, get) => ({
      username: "guest_" + Math.random().toString(36).slice(2, 6),
      coins: 300,
      plan: "free",
      planRenewsAt: null,
      orders: [],
      clips: [],
      courtVotes: {},
      royaleRegistered: false,
      processedSessions: [],
      setUsername: (username) => set({ username }),
      spend: (amount) => {
        if (get().coins < amount) return false;
        set({ coins: get().coins - amount });
        return true;
      },
      credit: (amount) => set({ coins: get().coins + amount }),
      purchase: (o, sessionId) => {
        if (sessionId && get().processedSessions.includes(sessionId)) return false;
        set({
          coins: get().coins + o.coins,
          orders: [{ ...o, id: uid("ord"), createdAt: Date.now() }, ...get().orders].slice(0, 50),
          processedSessions: sessionId ? [...get().processedSessions, sessionId] : get().processedSessions,
        });
        return true;
      },
      setPlan: (plan, cycle) =>
        set({
          plan,
          planRenewsAt: plan === "free" ? null : Date.now() + (cycle === "yearly" ? 365 : 30) * 86400_000,
        }),
      addClip: (c) => set({ clips: [{ ...c, id: uid("clip"), createdAt: Date.now() }, ...get().clips].slice(0, 40) }),
      removeClip: (id) => set({ clips: get().clips.filter((c) => c.id !== id) }),
      vote: (caseId, v) => set({ courtVotes: { ...get().courtVotes, [caseId]: v } }),
      registerRoyale: () => set({ royaleRegistered: true }),
    }),
    {
      name: "chesscast-wallet",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);

export type ToastTone = "success" | "danger" | "chaos" | "neutral";
export type Toast = { id: string; title: string; body?: string; tone?: ToastTone };

export type CheckoutTarget = { kind: "coin" | "plan"; id: string; cycle?: "monthly" | "yearly" };

type UIState = {
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  walletOpen: boolean;
  setWalletOpen: (v: boolean) => void;
  toasts: Toast[];
  toast: (t: Omit<Toast, "id">) => void;
  dismiss: (id: string) => void;
  checkout: CheckoutTarget | null;
  openCheckout: (c: CheckoutTarget | null) => void;
};

export const useUI = create<UIState>()((set, get) => ({
  commandOpen: false,
  setCommandOpen: (commandOpen) => set({ commandOpen }),
  walletOpen: false,
  setWalletOpen: (walletOpen) => set({ walletOpen }),
  toasts: [],
  toast: (t) => {
    const id = uid("t");
    set({ toasts: [...get().toasts, { ...t, id }].slice(-3) });
    setTimeout(() => get().dismiss(id), 4500);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((x) => x.id !== id) }),
  checkout: null,
  openCheckout: (checkout) => set({ checkout }),
}));
