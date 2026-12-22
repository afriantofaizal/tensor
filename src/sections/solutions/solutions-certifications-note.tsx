import Link from "next/link"

import { certificationCount } from "@/src/sections/about/certifications-section"

/** Short proof line before the CTA, pointing to the full certification list on About */
export default function SolutionsCertificationsNote() {
  return (
    <section aria-labelledby="solutions-certified-heading" className="px-6 md:px-8 lg:px-12 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-5 border-t py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <h2
          id="solutions-certified-heading"
          className="font-display text-2xl leading-8 font-semibold tracking-[-0.02em] lg:col-span-5"
        >
          Certified and accredited
        </h2>
        <div className="flex flex-col items-start gap-4 lg:col-span-7">
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Our management systems are certified to ISO 9001, ISO 45001 and ISO 14001. We also hold Cyber Essentials,
            NSI Gold and Crown Commercial Service supplier status, among {certificationCount} certifications and
            memberships.
          </p>
          <Link
            href="/about#certifications"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-brand-text"
          >
            See all certifications
          </Link>
        </div>
      </div>
    </section>
  )
}
