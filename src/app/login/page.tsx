import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <section className="shell grid min-h-[calc(100dvh-16rem)] place-items-center py-16">
      <div className="card w-full max-w-md p-7 sm:p-9">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-white/[0.04]" />}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
