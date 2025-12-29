"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { plans } from "@/lib/services-data"
import { Check } from "lucide-react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"

export default function PlansPage() {
  const { user } = useAuth()
  const router = useRouter()

  const handleSelectPlan = (planId: string) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    router.push(`/checkout?plan=${planId}`)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl font-bold text-foreground">Flexible Plans for Every Business</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose the plan that fits your needs and scale as you grow.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col rounded-lg border-2 p-8 transition-all ${
                  plan.id === "professional" ? "border-primary bg-primary/5" : "border-border bg-card"
                }`}
              >
                <h3 className="font-heading text-2xl font-bold text-foreground">{plan.name}</h3>

                <div className="mt-6">
                  <span className="font-heading text-4xl font-bold text-foreground">${plan.price}</span>
                  <span className="text-sm text-muted-foreground">/month</span>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">Up to {plan.hours} hours per month</p>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handleSelectPlan(plan.id)}
                  className="mt-8 w-full"
                  variant={plan.id === "professional" ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
