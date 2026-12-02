"use client"

import Program from "../common/Program"
import { homeProgramsSection, programsData } from "@/lib/content"

export function ProgramsPreview() {

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">{homeProgramsSection.heading}</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          {homeProgramsSection.description}
        </p>
        <Program data={programsData}/>
      </div>
    </section>
  )
}
