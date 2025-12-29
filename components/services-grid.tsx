import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Essentials Support",
    description: "Everyday admin and organizational support",
    includes: [
      "Website Management",
      "Scheduling help",
      "Inbox cleanup",
      "Research",
      "Travel planning",
      "Document fixes",
      "Data tasks",
    ],
  },
  {
    title: "Content & Creative Suite",
    description: "Content creation without needing a full creative team",
    includes: ["Blog posts", "Captions", "Simple graphics", "Editing", "Presentations", "Short scripts"],
  },
  {
    title: "Business Ops Support",
    description: "Help with behind-the-scenes tasks that keep business moving",
    includes: ["Lead lists", "CRM updates", "Customer replies", "Invoicing", "Research"],
  },
  {
    title: "Web & Tech Assist",
    description: "Support for websites, digital tools, and troubleshooting",
    includes: ["Website updates", "Setup", "Troubleshooting", "Tool setup", "File moves"],
  },
  {
    title: "E-commerce Toolkit",
    description: "Support for online shop owners",
    includes: ["Listings", "Product images", "Follow-ups", "Inventory sheets", "Reviews"],
  },
  {
    title: "Marketing Boost",
    description: "Keep your content visible and consistent",
    includes: ["Social scheduling", "Keyword research", "Competitor checks", "Newsletters", "Reports"],
  },
  {
    title: "Personal Concierge",
    description: "Help with daily personal tasks",
    includes: ["Shopping help", "Booking", "Planning", "Price checks", "Gift ideas"],
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-foreground text-balance">
            Service Packages Overview
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple set of plans designed to fit different types of workflows. Pick one that matches your needs and
            scale up in the future.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <Card key={idx} className="flex flex-col overflow-hidden border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="font-heading text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-2">
                  {service.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
