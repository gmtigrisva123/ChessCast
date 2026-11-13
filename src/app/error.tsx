"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="shell grid min-h-[calc(100dvh-16rem)] place-items-center py-16 text-center" role="alert">
      <div>
        <p className="eyebrow text-live">Technical difficulties</p>
        <h1 className="display mt-5 text-[clamp(2.2rem,5vw,3.4rem)]">We dropped a piece.</h1>
        <p className="mx-auto mt-3 max-w-sm text-[16px] text-muted">Something went wrong on our side. Try again — your coins and clips are safe.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={() => retry()}>Try again</Button>
          <ButtonLink href="/" variant="secondary">
            Back home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
