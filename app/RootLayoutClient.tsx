"use client"

import type React from "react"

import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/providers/theme-provider"
import { Header } from "@/components/header"
import { FloatingIcons } from "@/components/floating-icons"

export function RootLayoutClient({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`}>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <FloatingIcons />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
