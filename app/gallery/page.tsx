"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import Hero from "@/components/common/Hero"
import { galleryAlbums, pageHeaders } from "@/lib/content"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <>
      <div className="pt-30">
        {/* Hero */}
        <Hero data={pageHeaders.gallery}/>

        {/* Albums */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {galleryAlbums.map((album, albumIdx) => (
              <div key={albumIdx} className="mb-16">
                <h2 className="text-2xl font-bold mb-8">{album.title}</h2>
                {album.images.length === 0 ? (
                  <p className="text-muted-foreground">Photos coming soon.</p>
                ) : (
                  <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {album.images.map((image, imgIdx) => (
                      <div
                        key={imgIdx}
                        className="relative h-40 rounded-lg overflow-hidden cursor-pointer group"
                        onClick={() => setSelectedImage(image)}
                      >
                        <Image
                          src={image}
                          alt={`${album.title} ${imgIdx + 1}`}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors"></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-2xl w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="relative h-96 w-full">
                <Image src={selectedImage} alt="Selected" fill className="object-contain" />
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  )
}
