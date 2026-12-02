"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/providers/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingIcons } from "@/components/floating-icons"

export function RootLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // The CMS admin panel renders its own full-screen UI.
  if (usePathname()?.startsWith("/keystatic")) return <>{children}</>

  return (
    <ThemeProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingIcons />
      <Analytics />
    </ThemeProvider>
  )
}
