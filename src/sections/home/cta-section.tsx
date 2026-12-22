import Link from "next/link"

import { Button } from "@/src/components/ui/button"

export default function CtaSection() {
  return (
    <section className="px-6 pt-10 pb-40 md:px-8 lg:px-12 lg:pt-20 lg:pb-60 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-8 border-t pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
        <h2 className="font-display text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-balance md:text-5xl lg:col-span-7 lg:text-6xl">
          Not sure which system fits your building?
        </h2>
        <div className="flex flex-col items-start gap-8 lg:col-span-5 lg:pt-3">
          <p className="text-base leading-7 text-muted-foreground md:text-lg">
            Tell us what you need to protect. We&apos;ll recommend the right setup, install it, and support it
            afterwards.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
