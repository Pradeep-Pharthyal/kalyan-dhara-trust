"use client"

import Hero from "@/components/common/Hero"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { AlertCircle, CheckCircle } from "lucide-react"
import { liveCasesData, pageHeaders } from "@/lib/content"

export default function LiveCasesPage() {
  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={pageHeaders.liveCauses}/>

        {/* Cases */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {liveCasesData.map((caseItem) => {
              const isCompleted = caseItem.status === "completed"

              return (
                <div key={caseItem.id} className="bg-card p-8 rounded-lg shadow-md border-l-4 border-[#3eb249]">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      {isCompleted ? (
                        <CheckCircle className="w-6 h-6 text-[#3eb249] shrink-0 mt-1" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-orange-500 shrink-0 mt-1" />
                      )}
                      <div>
                        <h3 className="text-2xl font-bold">{caseItem.title}</h3>
                        <p className="text-muted-foreground mt-2">{caseItem.description}</p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                        isCompleted ? "bg-[#3eb249]/10 text-[#3eb249]" : "bg-orange-500/10 text-orange-600"
                      }`}
                    >
                      {isCompleted ? "Completed" : "Active"}
                    </span>
                  </div>


                  {!isCompleted && (
                    <Link href="/donate" className="bg-[#3eb249] text-white px-6 py-2 rounded-lg hover:bg-[#35a042] transition-colors font-semibold cursor-pointer">
                      Contribute Now
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>
    </>
  )
}
