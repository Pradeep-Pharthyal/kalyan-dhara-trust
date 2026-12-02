"use client"

import { coreValues, coreValuesHeading } from "@/lib/content"

export function ValueProposition() {

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 animate-fade-in-down">{coreValuesHeading}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {coreValues.map((value, idx) => {
            const Icon = value.icon
            return (
              <div
                key={idx}
                className="bg-card p-8 rounded-xl shadow-md hover:shadow-lg transition-transform hover:scale-105 transform duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#3eb249] flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-[#293070] dark:text-white">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
