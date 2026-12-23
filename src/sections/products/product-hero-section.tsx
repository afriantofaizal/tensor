import Link from "next/link"

import { Button } from "@/src/components/ui/button"
import { KeepHyphenated } from "@/src/components/ui/keep-hyphenated"
import { SectionHeading } from "@/src/components/ui/section-heading"
import type { ProductDetail } from "@/src/lib/data/product-details"
import { enquiryHref, solutionForLabel } from "@/src/lib/data/solutions"

export default function ProductHeroSection({ product }: { product: ProductDetail }) {
  const area = solutionForLabel(product.solution)

  return (
    <section aria-labelledby="product-heading" className="px-6 pt-36 pb-16 md:px-8 lg:px-12 lg:pt-40 lg:pb-20 xl:px-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          {/* The area label doubles as the way back to its section on /solutions */}
          {area ? (
            <Link
              href={`/solutions#${area.id}`}
              className="relative text-sm leading-6 font-medium text-brand-text underline-offset-4 after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:underline"
            >
              {product.solution}
            </Link>
          ) : (
            <p className="text-sm leading-6 font-medium text-brand-text">{product.solution}</p>
          )}
          <SectionHeading
            as="h1"
            id="product-heading"
            className="max-w-2xl text-4xl leading-[1.1] md:text-5xl"
          >
            <KeepHyphenated>{product.title}</KeepHyphenated>
          </SectionHeading>
        </div>
        <p className="max-w-2xl text-lg leading-8 text-pretty text-foreground/90">
          <KeepHyphenated>{product.summary}</KeepHyphenated>
        </p>
        <Button asChild size="lg">
          <Link href={enquiryHref(product.slug)}>Enquire about this system</Link>
        </Button>
      </div>
    </section>
  )
}
