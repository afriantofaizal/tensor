import type { Metadata } from "next"

import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import ContactMapSection from "@/src/sections/contact/contact-map-section"
import ContactSection from "@/src/sections/contact/contact-section"

export const metadata: Metadata = {
  title: "Contact us | Tensor Security Asia Pacific",
  description:
    "Talk to Tensor Security Asia Pacific about biometric, surveillance, intelligence and EO/IR systems for your site.",
}

export default function ContactPage() {
  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <ContactSection />
        <ContactMapSection />
      </main>
      <Footer />
    </div>
  )
}
