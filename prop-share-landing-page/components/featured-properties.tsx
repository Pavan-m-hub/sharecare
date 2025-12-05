export default function FeaturedProperties() {
  const properties = [
    {
      name: "Grade-A Office Complex",
      location: "Bengaluru",
      minInvestment: "₹500",
      targetIRR: "13.5%",
      lockIn: "5 years",
      funding: 75,
      image: "bg-gradient-to-br from-blue-100 to-teal-50",
    },
    {
      name: "Residential Apartments",
      location: "Mumbai",
      minInvestment: "₹500",
      targetIRR: "14.2%",
      lockIn: "5 years",
      funding: 60,
      image: "bg-gradient-to-br from-teal-100 to-blue-50",
    },
    {
      name: "Retail Space",
      location: "Pune",
      minInvestment: "₹500",
      targetIRR: "12.8%",
      lockIn: "5 years",
      funding: 45,
      image: "bg-gradient-to-br from-blue-50 to-teal-100",
    },
    {
      name: "Commercial Hub",
      location: "Hyderabad",
      minInvestment: "₹500",
      targetIRR: "15.1%",
      lockIn: "5 years",
      funding: 85,
      image: "bg-gradient-to-br from-teal-50 to-blue-100",
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Featured properties
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property, i) => (
            <div
              key={i}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Property Image */}
              <div className={`w-full h-40 ${property.image}`} />

              {/* Property Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{property.name}</h3>
                  <p className="text-xs text-muted-foreground">{property.location}</p>
                </div>

                {/* Key Info Grid */}
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-muted-foreground">Min Inv.</p>
                    <p className="font-semibold text-foreground text-xs">{property.minInvestment}</p>
                  </div>
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-muted-foreground">Target IRR</p>
                    <p className="font-semibold text-foreground text-xs">{property.targetIRR}</p>
                  </div>
                  <div className="bg-muted/50 rounded p-2">
                    <p className="text-muted-foreground">Lock-in</p>
                    <p className="font-semibold text-foreground text-xs">{property.lockIn}</p>
                  </div>
                </div>

                {/* Funding Progress */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground">Funding progress</span>
                    <span className="text-xs font-semibold text-foreground">{property.funding}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all"
                      style={{ width: `${property.funding}%` }}
                    />
                  </div>
                </div>

                {/* Button */}
                <button className="w-full mt-4 px-4 py-2 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-muted transition-colors">
                  View details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
