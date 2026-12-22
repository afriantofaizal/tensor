import type { Metadata } from "next"

import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import { solutionCatalog } from "@/src/lib/data/solution-catalog"
import CtaSection from "@/src/sections/home/cta-section"
import SolutionAreaNav from "@/src/sections/solutions/solution-area-nav"
import SolutionAreaSection from "@/src/sections/solutions/solution-area-section"
import SolutionsCertificationsNote from "@/src/sections/solutions/solutions-certifications-note"
import SolutionsHeroSection from "@/src/sections/solutions/solutions-hero-section"

export const metadata: Metadata = {
  title: "Solutions | Tensor Security Asia Pacific",
  description:
    "Biometric, intelligence, surveillance and EO/IR security systems, supplied, installed and supported by Tensor Security Asia Pacific.",
}

export default function SolutionsPage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <SolutionsHeroSection areas={solutionCatalog} />
        {/* The area bar sticks only while the area sections are on screen */}
        <div>
          <SolutionAreaNav areas={solutionCatalog.map(({ id, name }) => ({ id, name }))} />
          {solutionCatalog.map((area) => (
            <SolutionAreaSection key={area.id} area={area} />
          ))}
        </div>
        <SolutionsCertificationsNote />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
