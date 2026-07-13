import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Timeline } from "@/components/sections/Timeline";
import { WhyJoin } from "@/components/sections/WhyJoin";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <WhatWeDo />
      <Timeline />
      <WhyJoin />
      <FinalCTA />
    </>
  );
}
