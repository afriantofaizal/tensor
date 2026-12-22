import Link from "next/link"

import { SectionHeading } from "@/src/components/ui/section-heading"
import { productDetails } from "@/src/lib/data/product-details"
import { solutions } from "@/src/lib/data/solutions"
import { certificationCount } from "@/src/sections/about/certifications-section"

const facts = [
  { term: "Established", value: "2017" },
  { term: "Office", value: "Singapore" },
  { term: "Solution areas", value: String(solutions.length) },
  { term: "Systems", value: String(productDetails.length) },
  { term: "Certifications and memberships", value: String(certificationCount) },
]

export default function AboutIntroSection() {
  return (
    // Pulled up so the card overlaps the bottom of the hero image, as in the design
    <section className="relative z-10 -mt-24 px-6 md:px-8 lg:-mt-35.25 lg:px-12 xl:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 rounded-2xl border bg-linear-to-r from-primary-foreground to-accent/50 px-6 py-10 backdrop-blur-[32px] md:px-12 md:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-10">
          <SectionHeading className="max-w-lg text-4xl leading-[1.1] md:text-5xl lg:w-120 lg:shrink-0">
            One vendor from supply to support
          </SectionHeading>
          <p className="max-w-136 text-base leading-7 text-muted-foreground lg:self-center">
            Since 2017 we have sourced proven security technology from around the world and shaped it to each
            client&apos;s site. Our work covers{" "}
            <Link href="/solutions" className="font-medium text-foreground underline underline-offset-4 hover:text-brand-text">
              four solution areas
            </Link>
            : biometric recognition, intelligence and video analytics, surveillance, and EO/IR multi-sensor
            observation. A wide global network and proven technical capability let us deliver high-quality systems
            and support them long after installation.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {facts.map(({ term, value }) => (
            <div key={term} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{term}</dt>
              <dd className="text-xl font-medium text-foreground tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
