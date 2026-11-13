"use client";

import { useEffect } from "react";
import { useAccount } from "@/lib/account";
import { Toaster } from "../ui/toaster";
import { CheckoutModal } from "./checkout-modal";
import { CommandMenu } from "./command-menu";
import { WalletDrawer } from "./wallet-drawer";

/** App-wide overlays, plus the account sync (on load and whenever the tab regains focus). */
export function Overlays() {
  const refresh = useAccount((s) => s.refresh);
  useEffect(() => {
    refresh();
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refresh]);

  return (
    <>
      <WalletDrawer />
      <CheckoutModal />
      <CommandMenu />
      <Toaster />
    </>
  );
}
