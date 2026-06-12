"use client"

import Hero from "@/components/common/Hero"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { AlertCircle, CheckCircle } from "lucide-react"
import { liveCasesHeroDetails } from "../constants/heroDetails"
import { liveCasesData } from "../constants/liveCausesData"

export default function LiveCasesPage() {
  // const cases = [
  //   {
  //     id: 1,
  //     title: "Support Gau Mata Care Program",
  //     description:
  //       "Ravi, age 8, urgently needs emergency surgery. Our medical fund is helping his family cover the treatment costs.",
  //     status: "active",
  //     targetAmount: 50000,
  //     raisedAmount: 32000,
  //     deadline: "Dec 31, 2024",
  //   },
  //   {
  //     id: 2,
  //     title: "Education Scholarship for Priya",
  //     description:
  //       "Priya is a bright student but lacks resources for higher education. Help us sponsor her engineering degree.",
  //     status: "active",
  //     targetAmount: 150000,
  //     raisedAmount: 98000,
  //     deadline: "Jan 15, 2025",
  //   },
  //   {
  //     id: 3,
  //     title: "Livelihood Support for Farmer's Family",
  //     description:
  //       "Rajesh lost his crops in the flood. We're helping him restart his farming business and support his family.",
  //     status: "active",
  //     targetAmount: 75000,
  //     raisedAmount: 45000,
  //     deadline: "Jan 10, 2025",
  //   },
  //   {
  //     id: 4,
  //     title: "Safe Home for Orphan Children",
  //     description: "We're establishing a safe home for 10 orphan children who need shelter, care, and education.",
  //     status: "completed",
  //     targetAmount: 200000,
  //     raisedAmount: 200000,
  //     deadline: "Completed",
  //   },
  // ]

  const getProgress = (raised: number, target: number) => (raised / target) * 100

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={liveCasesHeroDetails}/>

        {/* Cases */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {liveCasesData.map((caseItem) => {
              // const progress = getProgress(caseItem.raisedAmount, caseItem.targetAmount)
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

                  {/* Progress Bar */}
                  {/* <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold">₹{caseItem.raisedAmount.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground">
                        Goal: ₹{caseItem.targetAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-[#3eb249] h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {Math.round(progress)}% funded • Deadline: {caseItem.deadline}
                    </p>
                  </div> */}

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
