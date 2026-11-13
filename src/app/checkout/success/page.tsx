import type { Metadata } from "next";
import { Suspense } from "react";
import { SuccessView } from "./success";

export const metadata: Metadata = { title: "Payment", robots: { index: false } };

export default function CheckoutSuccessPage() {
  return (
    <section className="shell grid min-h-[calc(100dvh-16rem)] place-items-center py-16 text-center">
      <div className="w-full max-w-xl">
        <Suspense fallback={null}>
          <SuccessView />
        </Suspense>
      </div>
    </section>
  );
}
