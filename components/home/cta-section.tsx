"use client"

import Link from "next/link"
import { homeCta } from "@/lib/content"

export function CTASection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-[#3eb249] to-[#293070] text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">{homeCta.heading}</h2>
        <p className="text-lg mb-8 opacity-90">
          {homeCta.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/donate"
            className="bg-white text-[#3eb249] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            Donate Now
          </Link>
          <Link
            href="/contact"
            className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition-colors font-semibold"
          >
            Get Involved
          </Link>
        </div>
      </div>
    </section>
  )
}
