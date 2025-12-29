import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl font-heading font-bold text-primary mb-4">404</div>
          <h1 className="font-heading text-3xl font-bold text-foreground">Page Not Found</h1>
          <p className="mt-4 text-muted-foreground">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-8 space-y-3">
            <Button asChild className="w-full">
              <Link href="/">Go Home</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/services">Browse Services</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
