import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold text-foreground">About TaskFlow</h1>

          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>
              TaskFlow is a leading online tasking service platform that connects businesses with skilled professionals
              to handle their administrative, creative, and technical needs.
            </p>

            <p>
              Founded with the mission to help businesses focus on what matters most, we provide flexible, scalable
              solutions for companies of all sizes. Our platform makes it easy to delegate tasks, track progress, and
              maintain quality standards.
            </p>

            <h2 className="font-heading text-2xl font-bold text-foreground">Why Choose TaskFlow?</h2>

            <ul className="space-y-2">
              <li>✓ Professional and vetted service providers</li>
              <li>✓ Transparent pricing with no hidden fees</li>
              <li>✓ Real-time project tracking and updates</li>
              <li>✓ Quality guarantee on all deliverables</li>
              <li>✓ Flexible plans that scale with your business</li>
              <li>✓ 24/7 customer support</li>
            </ul>

            <p>
              Whether you need help with email management, content creation, web development, or marketing, TaskFlow has
              the expertise and resources to support your business goals.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
