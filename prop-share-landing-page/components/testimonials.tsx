export default function Testimonials() {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Working professional, Bengaluru",
      avatar: "👨",
      quote:
        "PropShare made real estate investing simple and accessible. I started with just ₹500 and now have a diversified portfolio. Highly recommended!",
    },
    {
      name: "Priya Sharma",
      location: "Entrepreneur, Mumbai",
      avatar: "👩",
      quote:
        "The transparency and ease of tracking returns is incredible. The dashboard is intuitive and the customer support is always helpful.",
    },
    {
      name: "Amit Verma",
      location: "Finance Manager, Pune",
      avatar: "👨",
      quote:
        "Finally, a trustworthy platform for real estate investing. The regulatory compliance gives me complete peace of mind.",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            What our investors say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="bg-card rounded-xl border border-border p-8 space-y-4">
              <p className="text-muted-foreground leading-relaxed">"{testimonial.quote}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
