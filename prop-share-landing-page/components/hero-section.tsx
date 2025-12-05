import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Invest in properties, one share at a time.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                PropShare lets you invest small amounts into curated real-estate opportunities and track growth in one
                simple dashboard.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:opacity-90">
                Get started
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-muted bg-transparent">
                View properties
              </Button>
            </div>

            {/* Trust Line */}
            <div className="flex items-center gap-3 pt-4">
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background flex items-center justify-center text-xs font-bold text-white"
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Trusted by 50,000+ investors</span>
              </p>
            </div>
          </div>

          {/* Right Side - Dashboard Card */}
          <div className="relative">
            <div className="bg-card rounded-2xl border border-border shadow-lg p-8 space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Portfolio Value</p>
                <p className="text-4xl font-bold text-foreground">₹2,45,800</p>
                <p className="text-sm font-semibold text-green-600">+12.5% this month</p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">Property Allocation</p>
                <div className="space-y-2">
                  {["Grade-A Office", "Residential", "Retail"].map((property, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{property}</span>
                        <span className="font-semibold text-foreground">{[45, 35, 20][i]}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div className="bg-primary h-full rounded-full" style={{ width: `${[45, 35, 20][i]}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-border pt-4 flex justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Active Investments</p>
                  <p className="text-xl font-bold text-foreground">8</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Avg. IRR</p>
                  <p className="text-xl font-bold text-foreground">14.2%</p>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
