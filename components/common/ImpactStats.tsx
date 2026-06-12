import { impactStats } from '@/app/constants/impactStatsData'
import React from 'react'

const ImpactStats = () => {
  return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Impact</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {impactStats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl font-bold text-[#3eb249] mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
  )
}

export default ImpactStats
