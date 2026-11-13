"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "./button";
import { Input, Label, Select, Textarea } from "./field";

type State = { status: "idle" | "sending" | "sent" | "error"; message?: string };

/** Contact form for partners and investors. Posts to /api/contact (honeypot-protected). */
export function ContactForm({ topics, submitLabel = "Send message" }: { topics: string[]; submitLabel?: string }) {
  const id = useId();
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "sending" });
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error ?? "Something went wrong. Please try again.");
      setState({ status: "sent" });
      form.reset();
    } catch (err) {
      setState({ status: "error", message: (err as Error).message });
    }
  }

  if (state.status === "sent") {
    return (
      <div className="card flex min-h-80 flex-col items-center justify-center p-8 text-center" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-volt text-volt-ink">
          <Check size={26} strokeWidth={2.6} />
        </span>
        <h3 className="display mt-6 text-3xl">Message received.</h3>
        <p className="mt-3 max-w-sm text-muted">Thanks — the team replies within one business day.</p>
        <Button variant="secondary" size="sm" className="mt-6" onClick={() => setState({ status: "idle" })}>
          Send another
        </Button>
      </div>
    );
  }

  const sending = state.status === "sending";
  return (
    <form onSubmit={onSubmit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8" noValidate={false}>
      <div>
        <Label htmlFor={`${id}-name`}>Name</Label>
        <Input id={`${id}-name`} name="name" required autoComplete="name" placeholder="Ada Lovelace" maxLength={120} />
      </div>
      <div>
        <Label htmlFor={`${id}-email`}>Work email</Label>
        <Input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder="you@company.com" inputMode="email" />
      </div>
      <div>
        <Label htmlFor={`${id}-company`}>
          Company <span className="font-normal text-faint">(optional)</span>
        </Label>
        <Input id={`${id}-company`} name="company" autoComplete="organization" placeholder="Company or club" maxLength={160} />
      </div>
      <div>
        <Label htmlFor={`${id}-topic`}>Topic</Label>
        <Select id={`${id}-topic`} name="topic" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`${id}-message`}>Message</Label>
        <Textarea id={`${id}-message`} name="message" required minLength={10} maxLength={4000} placeholder="Tell us what you have in mind…" />
      </div>
      {/* Honeypot: hidden from people, tempting for bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
        <p className="text-[13px] text-faint" role={state.status === "error" ? "alert" : undefined}>
          {state.status === "error" ? <span className="text-live">{state.message}</span> : "We only use your details to reply."}
        </p>
        <Button type="submit" disabled={sending}>
          {sending ? <Loader2 size={16} className="animate-spin" /> : null}
          {sending ? "Sending…" : submitLabel}
          {!sending && <ArrowRight size={16} />}
        </Button>
      </div>
    </form>
  );
}
