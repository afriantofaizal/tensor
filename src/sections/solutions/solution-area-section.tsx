import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { SectionHeading } from "@/src/components/ui/section-heading"
import type { SolutionArea } from "@/src/lib/data/solution-catalog"
import { summarize } from "@/src/lib/data/product-details"

/** One solution area: what it covers on the left (sticky on desktop), its systems on the right */
export default function SolutionAreaSection({ area }: { area: SolutionArea }) {
  const headingId = `${area.id}-heading`

  return (
    <section
      id={area.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="scroll-mt-8 px-6 outline-none md:px-8 lg:px-12 xl:px-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 border-t py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <div className="flex flex-col gap-4">
            <SectionHeading id={headingId} className="text-4xl leading-[1.1] md:text-5xl">
              {area.name} solutions
            </SectionHeading>
            <p className="max-w-md text-base leading-7 text-muted-foreground">{area.description}</p>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-lg border bg-muted">
            <Image
              src={area.cover}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="flex flex-col lg:col-span-7">
          {area.products.map((product) => (
            <li key={product.slug} className="border-b first:border-t lg:first:border-t-0">
              <Link
                href={`/products/${product.slug}`}
                aria-labelledby={`${product.slug}-title`}
                className="group grid cursor-pointer gap-3 py-7 transition-colors sm:grid-cols-[1fr_auto] sm:gap-x-8 lg:px-4 lg:hover:bg-accent/50"
              >
                <h3 id={`${product.slug}-title`} className="text-xl leading-7 font-medium tracking-[-0.01em]">{product.title}</h3>
                <ArrowUpRight
                  className="hidden size-5 text-muted-foreground transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground sm:row-span-3 sm:block motion-reduce:transition-none"
                  aria-hidden
                />
                <p className="max-w-2xl text-base leading-7 text-muted-foreground">{summarize(product)}</p>
                <ul aria-label="Key features" className="flex flex-wrap gap-2 pt-1">
                  {product.features.slice(0, 3).map((feature) => (
                    <li key={feature.title} className="rounded-full border px-3 py-1 text-sm text-muted-foreground">
                      {feature.title}
                    </li>
                  ))}
                  {product.features.length > 3 && (
                    <li className="px-1 py-1 text-sm text-muted-foreground">+{product.features.length - 3} more</li>
                  )}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
