import Link from "next/link"

import { certificationCount } from "@/src/sections/about/certifications-section"

/** How every system is delivered. Confirmed company facts only (PRODUCT.md); the steps are a real sequence, hence the ordered list. */
const steps = [
  { title: "Supply", description: "Sourced from proven manufacturers and matched to your requirements." },
  { title: "Installation", description: "Fitted to your site and configured by our engineers." },
  { title: "Support", description: "Help is available 24/7 after installation." },
]

export default function ProductDeliverySection() {
  return (
    <section aria-labelledby="delivery-heading" className="px-6 pt-10 md:px-8 lg:px-12 lg:pt-20 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-8 border-t pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-16">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <h2 id="delivery-heading" className="text-2xl leading-8 font-semibold tracking-[-0.6px]">
            Supplied, installed and supported by Tensor
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            One vendor from supply to support, working from our office in Singapore.
          </p>
        </div>
        <div className="flex flex-col gap-8 lg:col-span-8">
          <ol className="grid gap-6 sm:grid-cols-3">
            {steps.map((step) => (
              <li key={step.title} className="flex flex-col gap-1 border-t pt-4">
                <h3 className="text-base leading-6 font-medium">{step.title}</h3>
                <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Certified to ISO 9001, ISO 45001 and ISO 14001, with Cyber Essentials, NSI Gold and Crown Commercial Service
            supplier status, among {certificationCount} certifications and memberships.{" "}
            <Link
              href="/about#certifications"
              className="relative font-medium text-foreground underline underline-offset-4 transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:text-brand-text"
            >
              See all certifications
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
