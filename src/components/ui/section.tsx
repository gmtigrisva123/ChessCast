import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, dot }: { children: React.ReactNode; className?: string; dot?: string }) {
  return (
    <div className={cn("eyebrow inline-flex items-center gap-2 text-muted", className)}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: dot ?? "var(--color-volt)" }} />
      {children}
    </div>
  );
}

/** Standard section heading: eyebrow, display title, optional lead. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  dot,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  dot?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dot={dot}>{eyebrow}</Eyebrow>}
      <h2 className="display mt-5 text-[clamp(2.1rem,4.6vw,3.6rem)]">{title}</h2>
      {lead && <p className="mt-5 text-[17px] leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

/** Top-of-page hero used by the secondary pages. */
export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  aside,
  dot,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  dot?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="backdrop-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className={cn("shell relative grid items-center gap-12 pb-16 pt-14 sm:pb-20 sm:pt-20", aside && "lg:grid-cols-[1.05fr_0.95fr]")}>
        <div className={cn(!aside && "max-w-3xl")}>
          <div className="rise">
            <Eyebrow dot={dot}>{eyebrow}</Eyebrow>
          </div>
          <h1 className="display rise mt-6 text-[clamp(2.6rem,6.4vw,5rem)]" style={{ "--d": 1 } as React.CSSProperties}>
            {title}
          </h1>
          <p className="rise mt-6 max-w-xl text-[18px] leading-relaxed text-muted" style={{ "--d": 2 } as React.CSSProperties}>
            {lead}
          </p>
          {actions && (
            <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ "--d": 3 } as React.CSSProperties}>
              {actions}
            </div>
          )}
        </div>
        {aside && (
          <div className="rise min-w-0" style={{ "--d": 3 } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
