"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAuth } from "@/hooks/useAuth"

export function Hero() {
  const { user } = useAuth()

  return (
    <section className="relative isolate overflow-hidden bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-2">
            <span className="text-sm font-medium text-primary">Get Things Done</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold tracking-tight text-foreground">
            Get Things Done <br />
            <span className="text-primary">Without the Stress</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Flexible online tasking services that help you stay organized, save time, and keep your work moving. From
            admin support to creative services.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {user ? (
              <>
                <Button asChild size="lg" className="rounded-lg">
                  <Link href="/services">Browse Services</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-lg bg-transparent">
                  <Link href="/dashboard">My Dashboard</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="lg" className="rounded-lg">
                  <Link href="/auth/signup">Get Started</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-lg bg-transparent">
                  <Link href="/services">Explore Services</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
