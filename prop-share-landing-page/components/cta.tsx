export default function CTA() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Ready to start investing in real estate?
          </h2>
          <p className="text-lg text-muted-foreground">
            Create your free account in a few minutes and explore live opportunities.
          </p>
        </div>

        <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg inline-block">
          Get started now
        </button>
      </div>
    </section>
  )
}
