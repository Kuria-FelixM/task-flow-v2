"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function SuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-primary" />
          </div>

          <h1 className="font-heading text-3xl font-bold text-foreground">Payment Successful!</h1>
          <p className="mt-4 text-muted-foreground">
            Thank you for your purchase. Your order has been created and is being processed.
          </p>

          {orderId && (
            <div className="mt-6 rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-mono font-bold text-foreground mt-1">{orderId}</p>
            </div>
          )}

          <div className="mt-8 space-y-3">
            <Button onClick={() => router.push("/dashboard")} className="w-full">
              Go to Dashboard
            </Button>
            <Button onClick={() => router.push("/services")} variant="outline" className="w-full">
              Browse More Services
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
