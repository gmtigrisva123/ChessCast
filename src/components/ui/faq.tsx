import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Accordion on native <details name>: keyboard and screen-reader friendly, one open at a time, no JS. */
export function Faq({ items, name = "faq" }: { items: FaqItem[]; name?: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => (
        <details key={f.q} name={name} className="faq group" open={i === 0}>
          <summary className="flex items-center justify-between gap-6 py-5 text-left sm:py-6">
            <span className="font-display text-[18px] font-semibold tracking-[-0.015em] text-fg/85 transition-colors group-open:text-fg group-hover:text-fg sm:text-[20px]">
              {f.q}
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-open:rotate-45 group-open:border-transparent group-open:bg-volt group-open:text-volt-ink">
              <Plus size={16} />
            </span>
          </summary>
          <p className="max-w-2xl pb-6 text-[15.5px] leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
