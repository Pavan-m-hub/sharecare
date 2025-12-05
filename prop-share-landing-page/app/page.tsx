import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import StatsSection from "@/components/stats-section"
import WhyPropShare from "@/components/why-propshare"
import HowItWorks from "@/components/how-it-works"
import FeaturedProperties from "@/components/featured-properties"
import Testimonials from "@/components/testimonials"
import FAQ from "@/components/faq"
import CTA from "@/components/cta"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <WhyPropShare />
      <HowItWorks />
      <FeaturedProperties />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
