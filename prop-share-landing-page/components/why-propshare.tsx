export default function WhyPropShare() {
  const features = [
    {
      title: "Curated properties",
      description: "Our expert team hand-picks every property to ensure quality and potential returns.",
      icon: "🎯",
    },
    {
      title: "Transparent dashboards",
      description: "Real-time updates on your investments, returns, and property performance.",
      icon: "📊",
    },
    {
      title: "Secure payments & KYC",
      description: "Bank-grade security with complete regulatory compliance and instant KYC.",
      icon: "🔒",
    },
    {
      title: "Easy exits",
      description: "Flexible options to exit investments when you need liquidity.",
      icon: "💳",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Why invest with PropShare?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for smart real estate investing
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="bg-card rounded-xl border border-border p-8 space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
