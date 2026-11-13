"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False on the server and during hydration, true afterwards — for browser-only state (wallet, clock). */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
