import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Rezende Remodelação | Remodelações em Lisboa",
  description:
    "Especialistas em remodelação de apartamentos, casas de banho e cozinhas em Lisboa e arredores. Qualidade, prazo e transparência garantidos.",
  keywords: "remodelação, Lisboa, apartamentos, casas de banho, cozinhas, obras, renovação",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1e4d5c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-PT">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
