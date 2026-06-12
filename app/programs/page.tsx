"use client"

import Hero from "@/components/common/Hero"
import { programsHeroDetails } from "../constants/heroDetails"
import Program from "@/components/common/Program"
import { programsData } from "../constants/programsData"

export default function ProgramsPage() {

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={programsHeroDetails}/>

        {/* Programs Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <Program data={programsData} />
          </div>
        </section>
      </div>
    </>
  )
}
