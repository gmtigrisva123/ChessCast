import { Eyebrow } from "./section";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <article className="shell py-16 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="display mt-6 text-[clamp(2.4rem,6vw,4rem)]">{title}</h1>
        <p className="mt-4 font-mono text-[12.5px] text-faint">Last updated {updated}</p>
        <div className="prose-legal mt-10 text-[16px] leading-relaxed">{children}</div>
      </div>
    </article>
  );
}
