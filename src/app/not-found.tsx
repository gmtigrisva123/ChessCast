import type { Metadata } from "next";
import { Piece } from "@/components/chess/piece";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="shell grid min-h-[calc(100dvh-16rem)] place-items-center py-16 text-center">
      <div>
        <div className="mx-auto flex w-fit items-end gap-1" aria-hidden="true">
          <span className="display text-[clamp(6rem,22vw,11rem)] leading-none">4</span>
          <Piece type="k" color="w" className="mb-[0.08em] h-[clamp(5rem,18vw,9rem)] w-[clamp(5rem,18vw,9rem)] -rotate-[78deg]" />
          <span className="display text-[clamp(6rem,22vw,11rem)] leading-none">4</span>
        </div>
        <h1 className="display mt-6 text-[clamp(1.8rem,4vw,2.6rem)]">That square is empty.</h1>
        <p className="mx-auto mt-3 max-w-sm text-[16px] text-muted">The page you&apos;re looking for has been captured, or never existed. The show is still on, though.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/live">Watch live</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
