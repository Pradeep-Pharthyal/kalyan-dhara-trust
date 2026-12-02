"use client"

import { homeVideo } from "@/lib/content"

export function CowWelfareVideo() {
  if (!homeVideo.url) return null

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 animate-fade-in-down text-[#293070] dark:text-white">
            {homeVideo.heading}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {homeVideo.description}
          </p>
        </div>

        <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-border">
          <video
            src={homeVideo.url}
            controls
            preload="metadata"
            playsInline
            poster={homeVideo.poster || undefined}
            className="absolute inset-0 w-full h-full object-cover"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}
