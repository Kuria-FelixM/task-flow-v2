"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/hooks/useCart"
import { useRouter } from "next/navigation"
import { services } from "@/lib/services-data"
import { Trash2 } from "lucide-react"

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, total, clearCart } = useCart()
  const router = useRouter()

  const handleCheckout = () => {
    router.push("/checkout")
  }

  if (cart.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background">
          <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
            <h1 className="font-heading text-3xl font-bold text-foreground">Shopping Cart</h1>
            <div className="mt-12 text-center">
              <p className="text-lg text-muted-foreground">Your cart is empty</p>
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
          <h1 className="font-heading text-3xl font-bold text-foreground">Shopping Cart</h1>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="space-y-4">
                {cart.map((item) => {
                  const service = services.find((s) => s.id === item.serviceId)
                  if (!service) return null

                  return (
                    <div key={item.serviceId} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                      <div className="flex-1">
                        <h3 className="font-heading text-lg font-bold text-foreground">{service.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">${item.price} per task</p>

                        <div className="mt-4 flex items-center gap-2">
                          <label className="text-sm text-muted-foreground">Quantity:</label>
                          <Input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.serviceId, Number.parseInt(e.target.value))}
                            className="w-16"
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-heading text-lg font-bold text-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <Button
                          onClick={() => removeFromCart(item.serviceId)}
                          variant="ghost"
                          size="sm"
                          className="mt-4 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-heading text-lg font-bold text-foreground">Order Summary</h3>

              <div className="mt-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold text-foreground">${total.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span className="font-heading font-bold text-foreground">Total</span>
                    <span className="font-heading text-xl font-bold text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button onClick={handleCheckout} className="mt-6 w-full">
                Proceed to Checkout
              </Button>

              <Button onClick={() => router.push("/services")} variant="outline" className="mt-3 w-full">
                Continue Shopping
              </Button>

              <Button onClick={clearCart} variant="ghost" className="mt-3 w-full text-destructive">
                Clear Cart
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
