"use client"

import Program from "../common/Program"
import { programsData } from "@/app/constants/programsData"

export function ProgramsPreview() {

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Our Programs</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          We work across multiple sectors to create meaningful impact and sustainable change in communities.
        </p>
        <Program data={programsData}/>
      </div>
    </section>
  )
}
