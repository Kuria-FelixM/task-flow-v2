"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useAuth } from "@/hooks/useAuth"
import { useRouter } from "next/navigation"

const pricingPlans = [
  {
    name: "Starter",
    price: "$299",
    period: "per month",
    description: "Perfect for small tasks and getting started",
    features: ["Up to 20 hours/month", "1 service category", "Email support", "Weekly check-ins"],
    planId: "starter",
  },
  {
    name: "Professional",
    price: "$699",
    period: "per month",
    description: "For growing businesses with regular needs",
    features: [
      "Up to 80 hours/month",
      "All service categories",
      "Priority email support",
      "Dedicated contact",
      "Bi-weekly check-ins",
    ],
    highlighted: true,
    planId: "professional",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "Let's talk",
    description: "For large operations with complex workflows",
    features: [
      "Unlimited hours",
      "All service categories",
      "24/7 phone support",
      "Account manager",
      "Custom integrations",
    ],
    planId: "enterprise",
  },
]

export function Pricing() {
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
    <section id="pricing" className="bg-muted/30 py-16 sm:py-24 border-b">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-foreground text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your workflow and scale whenever you need to.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {pricingPlans.map((plan, idx) => (
            <Card
              key={idx}
              className={`flex flex-col overflow-hidden transition-all ${
                plan.highlighted ? "border-primary shadow-lg scale-105 md:scale-100" : "border-border"
              }`}
            >
              <CardHeader>
                <h3 className="font-heading text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-3xl font-heading font-bold text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground ml-2">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <ul className="space-y-3 flex-grow mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="text-primary font-bold mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSelectPlan(plan.planId)}
                  className="w-full rounded-lg"
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {user ? "Select Plan" : "Get Started"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
