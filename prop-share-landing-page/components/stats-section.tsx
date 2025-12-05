export default function StatsSection() {
  const stats = [
    {
      label: "₹500 minimum investment",
      icon: "💰",
    },
    {
      label: "250+ properties funded",
      icon: "🏢",
    },
    {
      label: "Average projected IRR: 14%",
      icon: "📈",
    },
    {
      label: "Regulated & compliant",
      icon: "✓",
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-6 md:p-8 text-center space-y-3">
              <div className="text-3xl md:text-4xl">{stat.icon}</div>
              <p className="text-sm md:text-base font-semibold text-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
