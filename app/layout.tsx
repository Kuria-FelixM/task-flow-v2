import type React from "react"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import { Suspense } from "react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const poppins = Poppins({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-poppins" })

export const metadata: Metadata = {
  title: "TaskFlow | Online Tasking Services",
  description:
    "Flexible online tasking services that help you stay organized, save time, and keep your work moving. From admin support to marketing boost.",
  generator: "v0.app",
  openGraph: {
    title: "TaskFlow | Get Things Done Without the Stress",
    description:
      "Professional online tasking services with flexible pricing plans. Browse our marketplace and scale your business.",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        <meta name="theme-color" content="#3b82f6" />
      </head>
      <body>
        <Suspense fallback={null}>
          <div className="relative z-10 min-h-screen">{children}</div>
        </Suspense>

        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
