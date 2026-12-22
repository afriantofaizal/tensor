import Image from "next/image"

import assets from "@/src/assets/assets"
import { SectionHeading } from "@/src/components/ui/section-heading"

export default function AboutHeroSection() {
  return (
    <section aria-labelledby="about-heading" className="relative">
      <div className="flex flex-col items-center gap-6 px-6 pt-36 pb-10 text-center md:px-8 lg:pt-44 lg:pb-14">
        <SectionHeading
          as="h1"
          id="about-heading"
          className="max-w-4xl text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          We supply, install and support security systems
        </SectionHeading>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
          Biometric recognition, intelligence, surveillance and EO/IR observation for government and enterprise
          sites, from one Singapore-based vendor.
        </p>
      </div>

      {/* An EO/IR unit watching a harbour: the kind of installation we deliver. Blends into the page above and the card below. */}
      <div className="relative h-90 overflow-hidden md:h-130 lg:h-162.5">
        <Image
          src={assets.product_13}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-background via-transparent via-35% to-background"
        />
      </div>
    </section>
  )
}
