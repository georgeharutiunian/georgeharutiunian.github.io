import { hasCv, hasHeadshot } from "@/lib/assets";
import { Nav } from "@/components/site/Nav";
import { HeroBetween } from "@/components/sections/hero/HeroBetween";
import { HeroCover } from "@/components/sections/hero/HeroCover";
import { HeroRecord } from "@/components/sections/hero/HeroRecord";
import { Results } from "@/components/sections/Results";
import { Deals } from "@/components/sections/Deals";
import { AIWorkflow } from "@/components/sections/AIWorkflow";
import * as f from "./fonts";
import "./preview.css";

const directions = {
  a: { fonts: [f.aDisplay, f.aSans, f.aMono], Hero: HeroCover },
  b: { fonts: [f.bDisplay, f.bSans, f.bMono], Hero: HeroRecord },
  c: { fonts: [f.cDisplay, f.cSans, f.cMono], Hero: HeroBetween },
} as const;

/** Preview only (not linked, not indexed): one direction applied to the real page. */
export function PreviewPage({ d }: { d: keyof typeof directions }) {
  const { fonts, Hero } = directions[d];
  return (
    <div className={`pv ${fonts.map((x) => x.variable).join(" ")}`}>
      <Nav hasCv={hasCv} showVideo={false} />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <Hero hasCv={hasCv} hasHeadshot={hasHeadshot} />
        <Results index="01" />
        <Deals index="03" />
        <AIWorkflow index="05" />
      </main>
    </div>
  );
}
