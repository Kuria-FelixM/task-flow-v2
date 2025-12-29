"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAuth } from "@/hooks/useAuth"

export function CTA() {
  const { user } = useAuth()

  return (
    <section id="cta" className="bg-primary text-primary-foreground py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-balance">Ready to Get Things Done?</h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Join hundreds of busy professionals who've simplified their workflow with TaskFlow.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            {user ? (
              <>
                <Button asChild className="rounded-lg bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/services">Browse Services</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-lg text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  <Link href="/plans">View Plans</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild className="rounded-lg bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/auth/signup">Get Started Free</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-lg text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  <Link href="/auth/login">Sign In</Link>
                </Button>
              </>
            )}
          </div>

          <p className="mt-4 text-sm text-primary-foreground/70">No credit card required for browsing services.</p>
        </div>
      </div>
    </section>
  )
}
