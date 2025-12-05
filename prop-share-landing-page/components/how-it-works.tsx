export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: "Create your account",
      description: "Complete KYC in minutes and set up your investment profile.",
    },
    {
      number: 2,
      title: "Choose properties",
      description: "Browse curated property opportunities and compare returns.",
    },
    {
      number: 3,
      title: "Invest & track",
      description: "Invest and monitor returns in your personalized dashboard.",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">How it works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Step Card */}
              <div className="bg-card rounded-xl border border-border p-8 space-y-4">
                {/* Step Number Badge */}
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
