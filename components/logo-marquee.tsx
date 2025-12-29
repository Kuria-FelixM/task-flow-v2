"use client"
import { useState } from "react"

export function LogoMarquee() {
  const [pausedRow, setPausedRow] = useState<string | null>(null)

  const companies = [
    "Startup A",
    "Tech Ventures",
    "Creative Agency",
    "E-commerce Plus",
    "Marketing Co",
    "Business Hub",
    "Digital First",
    "Growth Labs",
  ]

  const secondRowCompanies = [
    "Innovation Inc",
    "Professional Services",
    "Design Studio",
    "Consulting Group",
    "Tech Solutions",
    "Brand Partners",
    "Digital Agency",
    "Enterprise Ops",
  ]

  const LogoCard = ({ name, rowId }: { name: string; rowId: string }) => (
    <div
      className="flex-shrink-0 mx-3"
      onMouseEnter={() => setPausedRow(rowId)}
      onMouseLeave={() => setPausedRow(null)}
    >
      <div className="px-4 py-3 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors flex items-center justify-center min-w-max">
        <span className="text-sm font-medium text-muted-foreground">{name}</span>
      </div>
    </div>
  )

  return (
    <section className="py-16 sm:py-20 overflow-hidden border-b bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
            Trusted by Businesses Everywhere
          </h2>
          <p className="mt-2 text-muted-foreground">
            From startups to enterprises, teams rely on TaskFlow to streamline their operations
          </p>
        </div>

        {/* Logo Marquee */}
        <div className="relative">
          {/* First Row - Scrolling Right */}
          <div className="flex overflow-hidden mb-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex animate-scroll-right whitespace-nowrap"
              style={{
                animationPlayState: pausedRow === "first" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...companies, ...companies, ...companies].map((company, index) => (
                <LogoCard key={`first-${index}`} name={company} rowId="first" />
              ))}
            </div>
          </div>

          {/* Second Row - Scrolling Left */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex animate-scroll-left whitespace-nowrap"
              style={{
                animationPlayState: pausedRow === "second" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {[...secondRowCompanies, ...secondRowCompanies, ...secondRowCompanies].map((company, index) => (
                <LogoCard key={`second-${index}`} name={company} rowId="second" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
