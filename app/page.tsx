import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Intro } from "@/components/intro"
import { ServicesGrid } from "@/components/services-grid"
import { CTA } from "@/components/cta"
import { Pricing } from "@/components/pricing"
import { LogoMarquee } from "@/components/logo-marquee"
import { Footer } from "@/components/footer"
import Script from "next/script"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export default function Home() {
  // Structured data for pricing
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://taskflow.com/#pricing",
    name: "Pricing Plans",
    description: "TaskFlow online tasking service pricing plans - Starter, Professional, and Enterprise packages",
    url: "https://taskflow.com/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "Online Tasking Services",
      description: "Professional online tasking services with flexible pricing tiers",
      offers: [
        {
          "@type": "Offer",
          name: "Starter Plan",
          price: "299",
          priceCurrency: "USD",
          description: "Up to 20 hours per month with email support",
        },
        {
          "@type": "Offer",
          name: "Professional Plan",
          price: "699",
          priceCurrency: "USD",
          description: "Up to 80 hours per month with priority support",
        },
        {
          "@type": "Offer",
          name: "Enterprise Plan",
          price: "Custom",
          priceCurrency: "USD",
          description: "Unlimited hours with dedicated account manager",
        },
      ],
    },
  }

  // Structured data for main page
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://taskflow.com/",
    name: "TaskFlow | Get Things Done Without the Stress",
    description:
      "Flexible online tasking services that help you stay organized, save time, and keep your work moving. From admin support to marketing boost.",
    url: "https://taskflow.com/",
    mainEntity: {
      "@type": "Organization",
      name: "TaskFlow",
      url: "https://taskflow.com",
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://taskflow.com/#pricing",
        name: "Pricing Section",
        url: "https://taskflow.com/#pricing",
      },
    ],
  }

  return (
    <>
      <Header />
      <main className="overflow-hidden min-h-[100dvh]">
        <Hero />
        <Intro />
        <ServicesGrid />
        <Pricing />
        <LogoMarquee />
        <CTA />

        <section className="py-12 border-t bg-muted/50">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-muted-foreground">Are you an administrator?</p>
            <Link href="/admin/login">
              <Button variant="outline" size="sm" className="mt-4 bg-transparent">
                Admin Portal
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />

      {/* JSON-LD structured data */}
      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
