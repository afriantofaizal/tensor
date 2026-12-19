import { GradientHeading } from "@/src/components/ui/section-heading"

export default function AboutIntroSection() {
  return (
    // Pulled up so the card overlaps the bottom of the hero video, as in the design
    <section className="relative z-10 -mt-24 px-6 md:px-8 lg:-mt-35.25 lg:px-12 xl:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl border bg-linear-to-r from-primary-foreground to-accent/50 px-6 py-10 backdrop-blur-[32px] md:px-12 md:py-14 lg:flex-row lg:gap-10">
        <GradientHeading className="max-w-lg text-4xl leading-[1.4] tracking-[-1.25px] md:text-5xl lg:w-120 lg:shrink-0">
          Providing the best for all our customers
        </GradientHeading>
        <p className="text-base leading-6 text-muted-foreground lg:self-center">
          We source proven innovations from around the world and shape them into solutions for each
          customer&apos;s needs, across tactical maritime, biometric security, tactical combat and intelligence.
          A wide global network and proven technical capability let us deliver high-quality systems and support them
          reliably long after installation.
        </p>
      </div>
    </section>
  )
}
