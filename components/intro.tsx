export function Intro() {
  return (
    <section className="bg-background py-16 sm:py-20 border-b">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-heading font-bold text-foreground">Why TaskFlow?</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Running a business or managing day-to-day responsibilities can get overwhelming fast. Our service handles
              tasks clearly and reliably, giving you support wherever you need it.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-lg font-heading font-bold text-primary">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground">Reliable Support</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Consistent, high-quality task execution across all projects.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-lg font-heading font-bold text-primary">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground">Save Time</h3>
                <p className="mt-1 text-sm text-muted-foreground">Focus on what matters while we handle the rest.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <span className="text-lg font-heading font-bold text-primary">✓</span>
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground">Scale Easily</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Pick a plan that matches your workflow and scale anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
