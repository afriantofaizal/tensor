import type { Metadata } from "next"

import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import AboutCtaSection from "@/src/sections/about/about-cta-section"
import AboutHeroSection from "@/src/sections/about/about-hero-section"
import AboutIntroSection from "@/src/sections/about/about-intro-section"
import CertificationsSection from "@/src/sections/about/certifications-section"
import CoreValuesSection from "@/src/sections/about/core-values-section"

export const metadata: Metadata = {
  title: "About us | Tensor Security Asia Pacific",
  description:
    "Tensor Security Asia Pacific supplies, installs and supports biometric, intelligence, surveillance and EO/IR security systems, with ISO 9001, ISO 45001 and ISO 14001 certification.",
}

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <AboutHeroSection />
        <AboutIntroSection />
        <CertificationsSection variant="detailed" className="pt-20 lg:pt-30" />
        <CoreValuesSection />
        <AboutCtaSection />
      </main>
      <Footer />
    </div>
  )
}
