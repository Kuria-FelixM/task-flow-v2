"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { services } from "@/lib/services-data"
import { useCart } from "@/hooks/useCart"
import { useAuth } from "@/hooks/useAuth"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Check } from "lucide-react"
import { useState } from "react"

export default function ServicesPage() {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const [selectedService, setSelectedService] = useState<string | null>(null)

  const handleAddToCart = (serviceId: string, price: number) => {
    if (!user) {
      router.push("/auth/login")
      return
    }
    addToCart(serviceId, price, 1)
    setSelectedService(serviceId)
    setTimeout(() => setSelectedService(null), 1500)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h1 className="font-heading text-4xl font-bold text-foreground">Our Services</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose from our comprehensive range of professional services tailored to your needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:shadow-md"
              >
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <Image src={service.image || "/placeholder.svg"} alt={service.name} fill className="object-cover" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-bold text-foreground">{service.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>

                  <div className="mt-4 space-y-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-heading text-3xl font-bold text-foreground">${service.price}</span>
                    <span className="text-sm text-muted-foreground">per task</span>
                  </div>

                  <Button
                    onClick={() => handleAddToCart(service.id, service.price)}
                    className="mt-6 w-full"
                    variant={selectedService === service.id ? "default" : "outline"}
                  >
                    {selectedService === service.id ? "Added to Cart!" : "Add to Cart"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
