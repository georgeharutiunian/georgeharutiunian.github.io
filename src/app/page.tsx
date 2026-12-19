import { videoUrl } from "@/content/profile";
import { hasCv, hasHeadshot, hasSecondaryPhoto } from "@/lib/assets";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { Results } from "@/components/sections/Results";
import { HowISell } from "@/components/sections/HowISell";
import { Deals } from "@/components/sections/Deals";
import { Experience } from "@/components/sections/Experience";
import { AIWorkflow } from "@/components/sections/AIWorkflow";
import { Skills } from "@/components/sections/Skills";
import { Video, toEmbedUrl } from "@/components/sections/Video";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { RecruiterView } from "@/components/overlays/RecruiterView";
import { CommandMenuHost } from "@/components/overlays/CommandMenuHost";

export default function Home() {
  const showVideo = Boolean(videoUrl && toEmbedUrl(videoUrl));
  const order = [
    "results",
    "how-i-sell",
    "deals",
    "experience",
    "ai-workflow",
    "skills",
    ...(showVideo ? ["video"] : []),
    "education",
    "contact",
  ];
  const n = (id: string) => String(order.indexOf(id) + 1).padStart(2, "0");

  return (
    <>
      <Nav hasCv={hasCv} showVideo={showVideo} />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <Hero hasCv={hasCv} hasHeadshot={hasHeadshot} />
        <Results index={n("results")} />
        <HowISell index={n("how-i-sell")} />
        <Deals index={n("deals")} />
        <Experience index={n("experience")} />
        <AIWorkflow index={n("ai-workflow")} />
        <Skills index={n("skills")} />
        {showVideo ? <Video index={n("video")} /> : null}
        <Education index={n("education")} />
        <Contact index={n("contact")} hasSecondaryPhoto={hasSecondaryPhoto} />
      </main>
      <Footer />
      {/* Overlays: direct children of <body> (the recruiter view prints on its own) */}
      <RecruiterView hasCv={hasCv} hasHeadshot={hasHeadshot} />
      <CommandMenuHost hasCv={hasCv} showVideo={showVideo} />
    </>
  );
}
