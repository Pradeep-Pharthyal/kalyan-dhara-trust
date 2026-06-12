"use client"

import { HeroSection } from "@/components/home/hero-section"
import { ValueProposition } from "@/components/home/value-proposition"
import { ProgramsPreview } from "@/components/home/programs-preview"
import { CTASection } from "@/components/home/cta-section"
import { CowWelfareVideo } from "@/components/home/cow-welfare-video"
import { heroSlides } from "./constants/homePageHero"
import FaqSection from "@/components/common/FaqSection"
import { faqData } from "./constants/faqData"
import OurMissionAndVision from "@/components/common/OurMissionAndVision"
import LiveCausesSection from "@/components/home/LiveCauses"
import { liveCasesData } from "./constants/liveCausesData"

export default function Home() {
  return (
    <>
      <div className="pt-30">
        <HeroSection slides={heroSlides} />
        <ValueProposition />
        <ProgramsPreview />
        <OurMissionAndVision/>
        <CowWelfareVideo/>
        <LiveCausesSection data={liveCasesData}/>
        <FaqSection data={faqData}/>
        <CTASection />
      </div>
    </>
  )
}
