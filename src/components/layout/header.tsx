"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, Search } from "lucide-react";
import { useAccount } from "@/lib/account";
import { NAV, NAV_COMPANY } from "@/lib/site";
import { useUI, useWallet } from "@/lib/store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn, formatNum } from "@/lib/utils";
import { ButtonLink } from "../ui/button";
import { Coin } from "../ui/coin";
import { Logo } from "../ui/logo";
import { Modal, ModalClose } from "../ui/modal";

function LiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex h-1.5 w-1.5", className)} aria-hidden="true">
      <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-70" />
      <span className="relative h-1.5 w-1.5 rounded-full bg-live" />
    </span>
  );
}

export function WalletChip({ className }: { className?: string }) {
  const coins = useWallet((s) => s.coins);
  const hydrated = useHydrated();
  const open = useUI((s) => s.setWalletOpen);
  return (
    <button
      type="button"
      onClick={() => open(true)}
      aria-label={hydrated ? `Wallet: ${formatNum(coins)} Chaos Coins` : "Wallet"}
      className={cn(
        "nums inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white/[0.05] pl-2.5 pr-3 text-[13.5px] font-semibold transition-colors hover:border-line-strong hover:bg-white/[0.1]",
        className,
      )}
    >
      <Coin />
      <span className="min-w-[2.2ch] text-left">{hydrated ? formatNum(coins) : "–"}</span>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const setCommandOpen = useUI((s) => s.setCommandOpen);
  const email = useAccount((s) => s.email);
  const accounts = useAccount((s) => s.enabled);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-full bg-volt px-4 py-2 text-sm font-semibold text-volt-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300",
          scrolled ? "frost border-line" : "border-transparent bg-ink/0",
        )}
      >
        <div className="shell flex h-16 items-center gap-6">
          <Link href="/" aria-label="ChessCast home" className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active(n.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-[14.5px] transition-colors",
                      active(n.href) ? "bg-white/[0.08] text-fg" : "text-muted hover:bg-white/[0.05] hover:text-fg",
                    )}
                  >
                    {n.live && <LiveDot />}
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="hidden h-9 items-center gap-2 rounded-full border border-line pl-3 pr-2 text-[13px] text-faint transition-colors hover:border-line-strong hover:text-fg lg:inline-flex"
              aria-keyshortcuts="Meta+K Control+K"
            >
              <Search size={14} />
              <span>Search</span>
              <kbd aria-hidden="true" className="rounded-md border border-line bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
                ⌘K
              </kbd>
            </button>
            <WalletChip />
            {accounts && email === null && (
              <Link href="/login" className="hidden h-9 items-center rounded-full px-3 text-[14.5px] text-muted transition-colors hover:text-fg lg:inline-flex">
                Sign in
              </Link>
            )}
            {/* The wrapper owns the breakpoint: the button's own display class would win over "hidden". */}
            <span className="hidden sm:inline-flex">
              <ButtonLink href="/live" size="sm">
                Watch live
              </ButtonLink>
            </span>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-white/[0.08] md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <Modal open={menu} onClose={() => setMenu(false)} label="Menu" variant="drawer">
        <div className="flex items-center justify-between px-5 pt-4">
          <Logo />
          <ModalClose onClose={() => setMenu(false)} />
        </div>
        <nav aria-label="Mobile" className="overflow-y-auto px-3 pb-5 pt-3">
          <ul>
            {[...NAV, ...NAV_COMPANY].map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setMenu(false)}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={cn("flex items-center justify-between rounded-2xl px-3 py-3.5 transition-colors active:bg-white/[0.08]", active(n.href) && "bg-white/[0.06]")}
                >
                  <span>
                    <span className="flex items-center gap-2 font-display text-[22px] font-semibold tracking-[-0.02em]">
                      {n.label}
                      {n.live && <LiveDot />}
                    </span>
                    <span className="text-[13.5px] text-faint">{n.hint}</span>
                  </span>
                  <ArrowRight size={18} className="text-faint" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-2 px-2">
            <ButtonLink href="/live" onClick={() => setMenu(false)}>
              Watch live
            </ButtonLink>
            {accounts && email === null && (
              <ButtonLink href="/login" variant="secondary" onClick={() => setMenu(false)}>
                Sign in
              </ButtonLink>
            )}
          </div>
        </nav>
      </Modal>
    </>
  );
}
