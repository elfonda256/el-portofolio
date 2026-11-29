import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { FieldBand } from "@/components/sections/FieldBand";
import { LatestContent } from "@/components/sections/LatestContent";
import { Portfolio } from "@/components/sections/Portfolio";
import { Journey } from "@/components/sections/Journey";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { features } from "@/data/site";
import { IntroLoader } from "@/components/scene/IntroLoader";

/**
 * Order follows what a recruiter asks, in turn: who is this (Hero), can they
 * ship (Work), who are they (About), where have they done it (Experience),
 * with what (Skills), and how do I reach them (Contact).
 */
export default function HomePage() {
  return (
    <>
      <IntroLoader />
      <Hero />
      <Portfolio />
      <About />
      <FieldBand />
      {features.showLatestContent && <LatestContent />}
      <Journey />
      <Skills />
      <Services />
      <Contact />
    </>
  );
}
