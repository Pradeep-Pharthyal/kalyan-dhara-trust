"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { HeroSlide } from "@/app/types/heroSlide"

interface HeroCarouselProps {
  slides: HeroSlide[]
}


export function HeroSection({slides }: HeroCarouselProps) {

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="relative h-150 overflow-hidden">
      {/* Carousel */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url('${slide.image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-linear-to-b from-[#3eb249]/60 via-[#293070]/50 to-[#293070]/70"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-down">{slides[currentIndex].heading}</h1>
        <p className="text-lg sm:text-xl lg:text-2xl mb-8 font-light">
          {slides[currentIndex].subHeading}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/donate"
            className="bg-[#3eb249] text-white px-8 py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold"
          >
            Donate Now
          </Link>
          <Link
            href="/programs"
            className="bg-white text-[#293070] px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            Our Programs
          </Link>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all ${idx === currentIndex ? "w-8 bg-white" : "w-2 bg-white/50"}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
