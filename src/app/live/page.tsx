import type { Metadata } from "next";
import { ArenaView } from "@/components/arena/arena";

export const metadata: Metadata = {
  title: "Arena — live chess with AI hosts",
  description: "Watch a live game called by three AI hosts, throw Chaos Cards that really change the position, or take the white pieces yourself.",
};

export default async function LivePage({ searchParams }: { searchParams: Promise<{ mode?: string }> }) {
  const { mode } = await searchParams;
  return <ArenaView initialMode={mode === "play" ? "play" : "watch"} />;
}
