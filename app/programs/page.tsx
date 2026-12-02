"use client"

import Hero from "@/components/common/Hero"
import Program from "@/components/common/Program"
import { pageHeaders, programsData } from "@/lib/content"

export default function ProgramsPage() {

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={pageHeaders.programs}/>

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
