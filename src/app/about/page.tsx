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
    "We elevate our end user to achieve their targets and assist in creating a higher standard of service.",
}

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main>
        <AboutHeroSection />
        <AboutIntroSection />
        <CoreValuesSection />
        <AboutCtaSection />
        <CertificationsSection />
      </main>
      <Footer />
    </div>
  )
}
