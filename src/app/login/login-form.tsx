"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Loader2, Mail, MailCheck } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { getSupabaseBrowser } from "@/lib/supabase/client";

type State = "idle" | "sending" | "sent" | "error";

export function LoginForm() {
  const sp = useSearchParams();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>(sp.get("error") ? "error" : "idle");
  const sb = getSupabaseBrowser();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!sb) return;
    setState("sending");
    const next = sp.get("next") ?? "/";
    const { error } = await sb.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setState(error ? "error" : "sent");
  }

  if (!sb) {
    return (
      <>
        <h1 className="display text-[40px]">Sign in</h1>
        <p className="mt-4 text-[15.5px] leading-relaxed text-muted">Accounts aren&apos;t switched on for this site yet. You don&apos;t need one: your coins, clips and votes are saved in this browser.</p>
        <ButtonLink href="/live" className="mt-7 w-full">
          Go to the Arena
        </ButtonLink>
      </>
    );
  }

  if (state === "sent") {
    return (
      <div role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-volt text-volt-ink">
          <MailCheck size={26} />
        </span>
        <h1 className="display mt-6 text-[36px]">Check your inbox</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-muted">
          We sent a sign-in link to <span className="font-medium text-fg">{email}</span>. It works once and expires soon.
        </p>
        <button type="button" onClick={() => setState("idle")} className="mt-6 text-[14.5px] font-medium text-volt hover:underline">
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <>
      <h1 className="display text-[40px]">Sign in</h1>
      <p className="mt-3 text-[15.5px] leading-relaxed text-muted">No password. We&apos;ll email you a link, and your wallet follows you to every device.</p>
      <form onSubmit={submit} className="mt-7">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          required
          autoFocus
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-invalid={state === "error" || undefined}
          aria-describedby={state === "error" ? "login-error" : undefined}
        />
        {state === "error" && (
          <p id="login-error" role="alert" className="mt-2 text-[13.5px] text-live">
            That link didn&apos;t work or has expired. Enter your email to get a new one.
          </p>
        )}
        <Button type="submit" size="lg" disabled={state === "sending"} className="mt-4 w-full">
          {state === "sending" ? <Loader2 size={17} className="animate-spin" /> : <Mail size={17} />}
          {state === "sending" ? "Sending…" : "Email me a sign-in link"}
        </Button>
      </form>
      <p className="mt-5 text-[13px] leading-relaxed text-faint">
        By continuing you agree to the{" "}
        <Link href="/terms" className="underline underline-offset-2 hover:text-fg">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
          Privacy Policy
        </Link>
        .
      </p>
      <Link href="/" className="mt-6 inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
        <ArrowLeft size={14} /> Back home
      </Link>
    </>
  );
}
