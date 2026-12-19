import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import CertificationsSection from "@/src/sections/about/certifications-section"
import AboutSection from "@/src/sections/home/about-section"
import CtaSection from "@/src/sections/home/cta-section"
import FaqSection from "@/src/sections/home/faq-section"
import HeroSection from "@/src/sections/home/hero-section"
import ProcessSection from "@/src/sections/home/process-section"
import ProductsBySolutionSection from "@/src/sections/home/products-by-solution-section"
import SolutionSection from "@/src/sections/home/solution-section"

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SolutionSection />
        <ProductsBySolutionSection />
        <ProcessSection />
        <CertificationsSection withIntro className="pt-20 lg:pt-30" />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
