"use client";

import { useState } from "react";
import { RefreshCw, Volume2 } from "lucide-react";
import { HOST_LIST, HOST_SAMPLES, speak, type Host } from "@/lib/hosts";
import { HostAvatar } from "../ui/host-avatar";
import { Reveal } from "../ui/reveal";
import { SectionHeader } from "../ui/section";

function HostCard({ host }: { host: Host }) {
  const lines = HOST_SAMPLES[host.id];
  const [i, setI] = useState(0);
  const line = lines[i % lines.length];

  return (
    <article className="card relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-44"
        style={{ background: `radial-gradient(80% 100% at 20% 0%, color-mix(in srgb, ${host.color} 22%, transparent), transparent 70%)` }}
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-4">
        <HostAvatar id={host.id} size={64} />
        <div className="min-w-0">
          <h3 className="display text-[26px]">{host.name}</h3>
          <p className="mt-1.5 text-[13px] font-medium" style={{ color: host.color }}>
            {host.role}
          </p>
        </div>
      </div>

      <p className="relative mt-5 text-[15px] leading-relaxed text-muted">{host.bio}</p>

      <figure className="relative mt-6 flex-1 rounded-2xl border border-line bg-ink/50 p-4">
        <blockquote key={i} className="rise min-h-[4.2em] font-display text-[18px] font-semibold leading-snug tracking-[-0.01em]" aria-live="polite">
          “{line}”
        </blockquote>
        <figcaption className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setI((n) => n + 1)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] font-medium text-fg transition-colors hover:border-line-strong hover:bg-white/[0.06]"
          >
            <RefreshCw size={13} /> Another line
          </button>
          <button
            type="button"
            onClick={() => {
              window.speechSynthesis?.cancel();
              speak(line, host.id, true);
            }}
            aria-label={`Hear ${host.name} say this line`}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Volume2 size={15} />
          </button>
        </figcaption>
      </figure>

      <dl className="relative mt-5 grid grid-cols-2 gap-3">
        {host.stats.map((s) => (
          <div key={s.label}>
            <dt className="text-[12px] text-faint">{s.label}</dt>
            <dd className="nums mt-0.5 font-display text-[22px] font-bold tracking-[-0.02em]">{s.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export function Hosts() {
  return (
    <section className="shell py-20 sm:py-24" aria-labelledby="hosts-title">
      <SectionHeader
        eyebrow="The hosts"
        dot="var(--color-amber)"
        title={
          <span id="hosts-title">
            Three voices. <span className="block text-muted">One long-running feud.</span>
          </span>
        }
        lead="They disagree about everything except this: your queen should not have been there. Every host has a personality, a rival and opinions about your opening."
      />
      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        {HOST_LIST.map((h, i) => (
          <Reveal key={h.id} delay={i * 90}>
            <HostCard host={h} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
