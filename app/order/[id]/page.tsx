"use client"

import { useRouter, useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useOrders } from "@/hooks/useOrders"
import { useAuth } from "@/hooks/useAuth"
import { Badge } from "@/components/ui/badge"
import { services } from "@/lib/services-data"

export default function OrderDetailsPage() {
  const router = useRouter()
  const params = useParams()
  const { orders } = useOrders()
  const { user } = useAuth()
  const orderId = params.id as string

  const order = orders.find((o) => o.id === orderId)

  if (!order || !user || order.userId !== user.id) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-2xl font-bold text-foreground">Order not found</h1>
            <Button onClick={() => router.push("/dashboard")} className="mt-4">
              Back to Dashboard
            </Button>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const statusSteps = [
    { label: "Order Placed", status: "pending" },
    { label: "Processing", status: "processing" },
    { label: "Completed", status: "completed" },
  ]

  const currentStepIndex = statusSteps.findIndex((step) => step.status === order.status)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Button onClick={() => router.push("/dashboard")} variant="ghost" className="mb-8">
            ← Back to Dashboard
          </Button>

          <div className="rounded-lg border border-border bg-card p-8">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-heading text-3xl font-bold text-foreground">{order.id}</h1>
                <p className="mt-2 text-muted-foreground">
                  Placed on {new Date(order.createdAt).toLocaleDateString()} at{" "}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary text-base px-3 py-1">{order.status}</Badge>
            </div>

            {/* Order Timeline */}
            <div className="mt-8">
              <h2 className="font-heading font-bold text-foreground mb-6">Order Status</h2>
              <div className="space-y-4">
                {statusSteps.map((step, idx) => {
                  const isCompleted = idx <= currentStepIndex
                  const isCurrent = idx === currentStepIndex

                  return (
                    <div key={step.status} className="flex items-center gap-4">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${
                          isCompleted ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${isCurrent ? "text-foreground" : "text-muted-foreground"}`}>
                          {step.label}
                        </p>
                        {isCurrent && <p className="text-sm text-accent">In progress</p>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Items */}
            <div className="mt-12">
              <h2 className="font-heading font-bold text-foreground mb-6">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item, idx) => {
                  const service = services.find((s) => s.id === item.serviceId)
                  return (
                    <div key={idx} className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div>
                        <p className="font-medium text-foreground">{service?.name || "Service"}</p>
                        <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Order Summary */}
            <div className="mt-8 border-t border-border pt-8">
              <div className="flex justify-between mb-4">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">${order.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="font-heading font-bold text-foreground">Total</span>
                <span className="font-heading font-bold text-primary">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
