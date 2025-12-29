"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl font-heading font-bold text-destructive mb-4">!</div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Something Went Wrong</h1>
          <p className="mt-4 text-muted-foreground">
            We encountered an error. Please try again or contact support if the problem persists.
          </p>
          <div className="mt-8 space-y-3">
            <Button onClick={reset} className="w-full">
              Try Again
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <a href="/">Go Home</a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
