import type { Metadata } from "next";
import { ArrowRight, Building2, Check, Code2, Megaphone, type LucideIcon } from "lucide-react";
import { CodeWindow, EventStream } from "@/components/partners/partners";
import { ButtonLink } from "@/components/ui/button";
import { ContactForm } from "@/components/ui/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { PageHero, SectionHeader } from "@/components/ui/section";
import { B2B_PLANS } from "@/lib/catalog";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Partners & API",
  description: "Sponsor a tournament with an AI host in your brand's voice, or add AI commentary, Chaos Cards and auto-clips to your chess platform with the ChessCast API.",
};

const ICONS: Record<string, LucideIcon> = { sponsor: Megaphone, api: Code2, enterprise: Building2 };

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners & API"
        dot="var(--color-ice)"
        title={
          <>
            Bring the stage <span className="block text-muted">to your platform.</span>
          </>
        }
        lead="Brands sponsor tournaments with an AI host that speaks in their voice. Chess platforms add commentary, Chaos Cards and auto-clips with a few lines of code."
        actions={
          <>
            <ButtonLink href="#contact">
              Talk to us <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="#offers" variant="secondary">
              See the options
            </ButtonLink>
          </>
        }
        aside={<CodeWindow />}
      />

      <section id="offers" className="shell scroll-mt-24 py-20 sm:py-24" aria-labelledby="offers-title">
        <SectionHeader eyebrow="Ways to partner" dot="var(--color-ice)" title={<span id="offers-title">Three ways to make drama together.</span>} />
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {B2B_PLANS.map((p, i) => {
            const Icon = ICONS[p.id] ?? Building2;
            const featured = p.id === "api";
            return (
              <Reveal as="li" key={p.id} delay={i * 80}>
                <article className={cn("flex h-full flex-col rounded-3xl border p-6 sm:p-7", featured ? "border-volt/60 bg-volt/[0.05]" : "border-line bg-white/[0.025]")}>
                  <span className={cn("grid h-12 w-12 place-items-center rounded-2xl", featured ? "bg-volt text-volt-ink" : "bg-white/[0.08] text-fg")}>
                    <Icon size={22} />
                  </span>
                  <h3 className="display mt-6 text-[28px]">{p.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted lg:min-h-[4.9em]">{p.description}</p>
                  <p className="mt-6 flex items-baseline gap-2">
                    <span className="nums display text-[34px]">{p.price}</span>
                    {p.unit && <span className="text-[14px] text-muted">{p.unit}</span>}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6 text-[14.5px]">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-fg/90">
                        <Check size={16} strokeWidth={2.4} className={cn("mt-[3px] shrink-0", featured ? "text-volt" : "text-muted")} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href="#contact" variant={featured ? "primary" : "secondary"} className="mt-7 w-full">
                    {p.cta}
                  </ButtonLink>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </section>

      <section id="api" className="scroll-mt-24 border-y border-line bg-raise py-20 sm:py-24" aria-labelledby="api-title">
        <div className="shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Real-time webhooks"
              title={<span id="api-title">Every moment is an event.</span>}
              lead="Commentary, Chaos Cards, clips, Court verdicts, Royale eliminations — pushed to your systems the moment they happen, with a 99.9% SLA on the API plan."
            />
            <ul className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 font-mono text-[13px] text-muted">
              {["commentary.line", "chaos.played", "clip.ready", "court.verdict", "royale.eliminated", "show.ended"].map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-volt" /> {e}
                </li>
              ))}
            </ul>
          </div>
          <EventStream />
        </div>
      </section>

      <section id="contact" className="shell grid scroll-mt-24 gap-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr]" aria-labelledby="contact-title">
        <div>
          <SectionHeader eyebrow="Contact" title={<span id="contact-title">Tell us about your stage.</span>} lead="Tournament, platform or brand — a tailored demo can be ready within 24 hours." />
          <p className="mt-6 text-[15px] text-muted">
            Prefer email?{" "}
            <a href={`mailto:${site.emails.partners}`} className="font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-volt">
              {site.emails.partners}
            </a>
          </p>
        </div>
        <ContactForm topics={["Tournament sponsorship", "License / API", "Enterprise", "Other"]} />
      </section>
    </>
  );
}
