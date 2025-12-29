"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/useCart"
import { useAuth } from "@/hooks/useAuth"
import { useOrders } from "@/hooks/useOrders"
import { plans, services } from "@/lib/services-data"
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user, isLoading: authLoading } = useAuth()
  const { cart, total, clearCart } = useCart()
  const { createOrder } = useOrders()

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const planId = searchParams.get("plan")

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login")
    }
  }, [user, authLoading, router])

  useEffect(() => {
    if (planId && ["starter", "professional", "enterprise"].includes(planId)) {
      setSelectedPlan(planId)
    }
  }, [planId])

  const orderItems = planId
    ? [
        {
          serviceId: `plan-${planId}`,
          quantity: 1,
          price: plans.find((p) => p.id === planId)?.price || 0,
        },
      ]
    : cart

  const orderTotal = planId ? plans.find((p) => p.id === planId)?.price || 0 : total

  const selectedPlanData = planId ? plans.find((p) => p.id === planId) : null

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim()
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumber(e.target.value))
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpiryDate(formatExpiryDate(e.target.value))
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setPaymentStatus("processing")
    setErrorMessage("")
    setIsProcessing(true)

    // Validate card details
    if (!cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) {
      setErrorMessage("Invalid card number")
      setPaymentStatus("error")
      setIsProcessing(false)
      return
    }

    if (!expiryDate.match(/^\d{2}\/\d{2}$/)) {
      setErrorMessage("Invalid expiry date")
      setPaymentStatus("error")
      setIsProcessing(false)
      return
    }

    if (!cvv.match(/^\d{3,4}$/)) {
      setErrorMessage("Invalid CVV")
      setPaymentStatus("error")
      setIsProcessing(false)
      return
    }

    // Simulate payment processing
    setTimeout(() => {
      try {
        if (user) {
          const order = createOrder(user.id, orderItems, orderTotal)
          setPaymentStatus("success")

          // Clear cart after successful order
          if (!planId) {
            clearCart()
          }

          // Redirect after success
          setTimeout(() => {
            router.push(`/dashboard?orderId=${order.id}`)
          }, 1500)
        }
      } catch (error) {
        setErrorMessage("Payment processing failed. Please try again.")
        setPaymentStatus("error")
        setIsProcessing(false)
      }
    }, 2000)
  }

  if (authLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
        <Footer />
      </>
    )
  }

  if (!user) {
    return null
  }

  if (orderItems.length === 0 && !planId) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-heading text-3xl font-bold text-foreground">Your cart is empty</h1>
              <Button onClick={() => router.push("/services")} className="mt-6">
                Continue Shopping
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-bold text-foreground">Checkout</h1>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {/* Order Summary */}
            <div className="md:col-span-2">
              <form onSubmit={handlePayment} className="space-y-8">
                {/* Payment Details */}
                <div className="rounded-lg border border-border bg-card p-6">
                  <h2 className="font-heading text-lg font-bold text-foreground">Payment Details</h2>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground">Cardholder Name</label>
                      <Input placeholder={user.name} disabled className="mt-2" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground">Card Number</label>
                      <Input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        maxLength={19}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground">Expiry Date</label>
                        <Input
                          type="text"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={handleExpiryChange}
                          maxLength={5}
                          required
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground">CVV</label>
                        <Input
                          type="text"
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                          maxLength={4}
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Messages */}
                {paymentStatus === "error" && (
                  <div className="flex gap-3 rounded-lg bg-destructive/10 p-4 text-destructive">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm">{errorMessage || "Payment failed. Please try again."}</p>
                  </div>
                )}

                {paymentStatus === "success" && (
                  <div className="flex gap-3 rounded-lg bg-primary/10 p-4 text-primary">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm">Payment successful! Redirecting to dashboard...</p>
                  </div>
                )}

                {/* Submit Button */}
                <Button type="submit" disabled={isProcessing || paymentStatus === "success"} className="w-full">
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : paymentStatus === "success" ? (
                    "Payment Complete"
                  ) : (
                    `Pay $${orderTotal.toFixed(2)}`
                  )}
                </Button>
              </form>
            </div>

            {/* Order Summary Sidebar */}
            <div className="rounded-lg border border-border bg-card p-6 h-fit">
              <h3 className="font-heading text-lg font-bold text-foreground">Order Summary</h3>

              <div className="mt-6 space-y-4">
                {planId && selectedPlanData ? (
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium text-foreground">{selectedPlanData.name} Plan</p>
                      <p className="text-sm text-muted-foreground">{selectedPlanData.hours} hours/month</p>
                    </div>
                    <p className="font-bold text-foreground">${selectedPlanData.price}</p>
                  </div>
                ) : (
                  orderItems.map((item) => {
                    const service = services.find((s) => s.id === item.serviceId)
                    return (
                      <div key={item.serviceId} className="flex justify-between">
                        <div>
                          <p className="font-medium text-foreground">{service?.name}</p>
                          <p className="text-sm text-muted-foreground">x{item.quantity}</p>
                        </div>
                        <p className="font-bold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    )
                  })
                )}

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between">
                    <p className="text-lg font-bold text-foreground">Total</p>
                    <p className="text-lg font-bold text-primary">${orderTotal.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
