import type { Metadata } from "next";
import { Courtroom } from "@/components/court/court";
import { PageHero } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Chess Court",
  description: "Chess crimes, AI lawyers and a jury of viewers. Read the case, hear both sides and cast your verdict.",
};

export default function CourtPage() {
  return (
    <>
      <PageHero
        eyebrow="Chess Court · In session"
        dot="var(--color-live)"
        title={
          <>
            Order on <span className="block text-muted">the board.</span>
          </>
        }
        lead="Stalling a won game? Typing “EZ”? Every week the community's worst chess crimes go on trial. The AI lawyers argue. You decide — and get paid for jury duty."
      />
      <section className="shell py-12 sm:py-16" aria-label="This week's cases">
        <Courtroom />
      </section>
    </>
  );
}
