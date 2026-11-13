import { Acts } from "@/components/home/acts";
import { ChaosDeck } from "@/components/home/chaos-deck";
import { FinalCta, HomeFaq, PricingTeaser } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Hosts } from "@/components/home/hosts";
import { Modes } from "@/components/home/modes";
import { Ticker } from "@/components/home/ticker";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Acts />
      <Hosts />
      <ChaosDeck />
      <Modes />
      <PricingTeaser />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
