"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useOrders } from "@/hooks/useOrders"
import { BarChart3, LogOut, TrendingUp, ShoppingCart, DollarSign } from "lucide-react"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { orders } = useOrders()

  useEffect(() => {
    const auth = localStorage.getItem("adminAuth")
    if (!auth) {
      router.push("/admin/login")
    } else {
      setIsAuthenticated(true)
      setIsLoading(false)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!isAuthenticated) {
    return null
  }

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = orders.length
  const completedOrders = orders.filter((o) => o.status === "completed").length
  const processingOrders = orders.filter((o) => o.status === "processing").length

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
      <div className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="font-heading text-sm font-bold text-primary-foreground">T</span>
            </div>
            <h1 className="font-heading text-lg font-bold text-foreground">TaskFlow Admin</h1>
          </div>
          <Button onClick={handleLogout} variant="outline" size="sm">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="font-heading text-3xl font-bold text-foreground">Dashboard</h2>
            <p className="mt-2 text-muted-foreground">Monitor orders and platform metrics</p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-4 mb-12">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="font-heading text-2xl font-bold text-foreground mt-2">${totalRevenue.toFixed(2)}</p>
                </div>
                <DollarSign className="h-8 w-8 text-primary opacity-20" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Orders</p>
                  <p className="font-heading text-2xl font-bold text-foreground mt-2">{totalOrders}</p>
                </div>
                <ShoppingCart className="h-8 w-8 text-primary opacity-20" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="font-heading text-2xl font-bold text-foreground mt-2">{completedOrders}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary opacity-20" />
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processing</p>
                  <p className="font-heading text-2xl font-bold text-foreground mt-2">{processingOrders}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary opacity-20" />
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="rounded-lg border border-border bg-card">
            <div className="p-6">
              <h3 className="font-heading text-lg font-bold text-foreground">Recent Orders</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-t border-border">
                  <tr className="text-sm text-muted-foreground text-left">
                    <th className="px-6 py-4 font-medium">Order ID</th>
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders
                    .slice(-10)
                    .reverse()
                    .map((order) => (
                      <tr key={order.id} className="text-sm hover:bg-muted/50">
                        <td className="px-6 py-4 font-mono font-bold text-foreground">{order.id}</td>
                        <td className="px-6 py-4 text-foreground">{order.userId}</td>
                        <td className="px-6 py-4 font-bold text-foreground">${order.total.toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {orders.length === 0 && (
              <div className="px-6 py-12 text-center text-muted-foreground">
                <p>No orders yet</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
