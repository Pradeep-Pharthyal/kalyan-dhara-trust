"use client"

import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background to-card">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          href="/"
          className="bg-[#3eb249] text-white px-8 py-3 rounded-lg hover:bg-[#35a042] transition-colors font-semibold inline-block"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
