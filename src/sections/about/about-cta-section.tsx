import Link from "next/link"

import { Button } from "@/src/components/ui/button"
import { contactDetails } from "@/src/lib/data/contact"

export default function AboutCtaSection() {
  return (
    <section aria-labelledby="about-cta-heading" className="px-6 pb-24 md:px-8 lg:px-12 lg:pb-36 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-10 rounded-2xl border bg-muted px-6 py-12 md:px-12 md:py-16 lg:grid-cols-12 lg:items-end">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <h2
            id="about-cta-heading"
            className="max-w-2xl font-display text-4xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-foreground md:text-5xl"
          >
            Let&apos;s plan the right security setup for your site
          </h2>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            Our engineers will recommend the right mix of biometric, intelligence, surveillance and EO/IR systems,
            then help you deploy and maintain it.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Contact us</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/solutions">View solutions</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Or email{" "}
            <a
              href={contactDetails.email.href}
              className="font-medium text-foreground underline underline-offset-4 hover:text-brand-text"
            >
              {contactDetails.email.label}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
