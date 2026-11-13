import { CHAOS_CARDS } from "@/lib/catalog";
import { HOSTS, type HostId } from "@/lib/hosts";
import { FenBoard } from "../chess/board";
import { ChaosIcon } from "../ui/chaos-card";
import { Coin } from "../ui/coin";
import { HostAvatar } from "../ui/host-avatar";
import { Reveal } from "../ui/reveal";
import { SectionHeader } from "../ui/section";

const BUBBLES: [HostId, string][] = [
  ["gambit", "TAKES THE QUEEN! SWALLOWS IT WHOLE!"],
  ["zugzwang", "Material swings by roughly nine pawns."],
  ["blunder", "Handing out queens like free samples."],
];

function VisualAir() {
  return (
    <div className="relative mx-auto w-[58%] max-w-[210px]">
      <FenBoard fen="r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7" highlight={["c5", "f8"]} className="rounded-xl" label="A game in progress" />
      <span className="absolute -left-3 -top-3 inline-flex h-6 items-center gap-1.5 rounded-md bg-live-deep px-1.5 text-[10.5px] font-bold tracking-wide text-white shadow-lg">
        <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" /> ON AIR
      </span>
    </div>
  );
}

function VisualHosts() {
  return (
    <ul className="w-full space-y-2.5">
      {BUBBLES.map(([id, text], i) => (
        <li key={id} className="flex items-center gap-2.5" style={{ paddingLeft: i * 14 }}>
          <HostAvatar id={id} size={30} />
          <span className="min-w-0 truncate rounded-2xl rounded-tl-md border border-line bg-white/[0.05] px-3 py-2 text-[12.5px]">
            <span className="font-semibold" style={{ color: HOSTS[id].color }}>
              {HOSTS[id].name.split(" ").slice(-1)}
            </span>{" "}
            <span className="text-fg/85">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function VisualCrowd() {
  return (
    <div className="grid w-full grid-cols-3 gap-2">
      {CHAOS_CARDS.map((c) => (
        <div key={c.id} className="flex flex-col items-center gap-2 rounded-xl border border-line bg-white/[0.03] py-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `color-mix(in srgb, ${c.accent} 16%, transparent)`, color: c.accent }}>
            <ChaosIcon id={c.id} size={17} />
          </span>
          <span className="nums inline-flex items-center gap-1 text-[11.5px] font-semibold text-muted">
            <Coin className="h-3 w-3" /> {c.cost}
          </span>
        </div>
      ))}
    </div>
  );
}

const ACTS = [
  { n: "01", title: "A game goes on air", body: "Any game can become a show — two strangers, a club night, a whole tournament. The board is the stage.", visual: <VisualAir /> },
  { n: "02", title: "The hosts start talking", body: "A hype caster, an ice-cold analyst and a roast comedian react to every move, and to each other.", visual: <VisualHosts /> },
  { n: "03", title: "The crowd bends the game", body: "Viewers throw Chaos Cards that really change the position. Fog, earthquakes, stolen seconds. Players opt in — and get a cut.", visual: <VisualCrowd /> },
];

export function Acts() {
  return (
    <section className="shell py-20 sm:py-24" aria-labelledby="acts-title">
      <SectionHeader
        eyebrow="How the show works"
        title={
          <span id="acts-title">
            Three acts. <span className="block text-muted">Thirty seconds to get it.</span>
          </span>
        }
      />
      <ol className="mt-14 grid gap-4 *:min-w-0 lg:grid-cols-3">
        {ACTS.map((a, i) => (
          <Reveal as="li" key={a.n} delay={i * 90} className="card flex flex-col overflow-hidden">
            <div className="grid h-56 place-items-center border-b border-line bg-ink/40 px-6 *:min-w-0" aria-hidden="true">
              {a.visual}
            </div>
            <div className="flex-1 p-6 sm:p-7">
              <span className="nums font-mono text-[12.5px] text-volt">{a.n}</span>
              <h3 className="display mt-3 text-[26px]">{a.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{a.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
