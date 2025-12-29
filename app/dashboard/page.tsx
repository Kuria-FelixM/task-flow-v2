"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { useOrders } from "@/hooks/useOrders"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const { orders } = useOrders()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">Loading...</div>
        <Footer />
      </>
    )
  }

  if (!user) {
    return null
  }

  const userOrders = orders.filter((order) => order.userId === user.id)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-primary" />
      case "processing":
        return <Clock className="h-5 w-5 text-accent" />
      case "pending":
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />
      default:
        return <AlertCircle className="h-5 w-5 text-destructive" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-primary/10 text-primary"
      case "processing":
        return "bg-accent/10 text-accent"
      case "pending":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-destructive/10 text-destructive"
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="font-heading text-4xl font-bold text-foreground">Welcome back, {user.name}!</h1>
            <p className="mt-2 text-lg text-muted-foreground">Manage your orders and track progress</p>
          </div>

          {/* Quick Actions */}
          <div className="mb-12 grid gap-4 md:grid-cols-3">
            <Button onClick={() => router.push("/services")} variant="outline" className="justify-start">
              Browse Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={() => router.push("/plans")} variant="outline" className="justify-start">
              View Plans
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button onClick={() => router.push("/cart")} variant="outline" className="justify-start">
              Go to Cart
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Orders Section */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Your Orders</h2>

            {userOrders.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-12 text-center">
                <p className="text-muted-foreground">No orders yet</p>
                <Button onClick={() => router.push("/services")} className="mt-4">
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {userOrders.map((order) => (
                  <div key={order.id} className="rounded-lg border border-border bg-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-heading text-lg font-bold text-foreground">{order.id}</h3>
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          Placed on {new Date(order.createdAt).toLocaleDateString()}
                        </p>

                        <div className="mt-4 space-y-1">
                          {order.items.map((item, idx) => (
                            <p key={idx} className="text-sm text-foreground">
                              {item.quantity}x Service • ${item.price.toFixed(2)}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-2 justify-end">
                          {getStatusIcon(order.status)}
                          <p className="font-heading text-lg font-bold text-foreground">${order.total.toFixed(2)}</p>
                        </div>
                        <Button
                          onClick={() => router.push(`/order/${order.id}`)}
                          variant="outline"
                          size="sm"
                          className="mt-4"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
