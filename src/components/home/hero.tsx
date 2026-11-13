import Link from "next/link";
import { ArrowRight, Swords } from "lucide-react";
import { ButtonLink } from "../ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="backdrop-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative grid items-center gap-12 pb-20 pt-10 *:min-w-0 sm:pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-28 lg:pt-16">
        <div>
          <Link
            href="/live"
            className="rise group inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.04] py-1.5 pl-2 pr-3.5 text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-live-deep px-2 py-0.5 text-[10.5px] font-bold tracking-wide text-white">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" /> LIVE
            </span>
            A game is on air right now
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="display rise mt-7 text-[clamp(3.1rem,8.4vw,6.75rem)]" style={{ "--d": 1 } as React.CSSProperties}>
            Every game
            <br />
            deserves
            <br />
            <span className="text-volt">a stage.</span>
          </h1>

          <p className="rise mt-7 max-w-[30rem] text-[18px] leading-relaxed text-muted sm:text-[19px]" style={{ "--d": 2 } as React.CSSProperties}>
            Three AI hosts with real personalities call every move. The crowd throws Chaos Cards that actually change the position. Chess will never be quiet again.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ "--d": 3 } as React.CSSProperties}>
            <ButtonLink href="/live" size="lg">
              Watch live <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/live?mode=play" size="lg" variant="secondary">
              <Swords size={17} /> Play the bot
            </ButtonLink>
          </div>

          <ul className="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-faint" style={{ "--d": 4 } as React.CSSProperties}>
            {["Free to watch", "No sign-up needed", "300 coins on the house"].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-volt" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise mx-auto w-full max-w-[540px] lg:max-w-none" style={{ "--d": 2 } as React.CSSProperties}>
          <HeroStage />
        </div>
      </div>
    </section>
  );
}
