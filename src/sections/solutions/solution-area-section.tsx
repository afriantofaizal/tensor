import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { KeepHyphenated } from "@/src/components/ui/keep-hyphenated"
import { SectionHeading } from "@/src/components/ui/section-heading"
import type { SolutionArea } from "@/src/lib/data/solution-catalog"

/** Feature titles as plain text, not chips, so they don't read as filters. Commas only: several titles contain "and". */
function featureLine(titles: string[]) {
  const shown = titles.slice(0, 3).join(", ")
  const rest = titles.length - 3
  return rest > 0 ? `Features: ${shown}, plus ${rest} more` : `Features: ${shown}`
}

/** One solution area: what it covers on the left (sticky on desktop), its systems on the right */
export default function SolutionAreaSection({ area }: { area: SolutionArea }) {
  const headingId = `${area.id}-heading`

  return (
    <section
      id={area.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="scroll-mt-12 px-6 outline-none md:px-8 lg:px-12 xl:px-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 border-t py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start lg:transition-[top] lg:duration-300 lg:ease-out motion-reduce:transition-none lg:[html[data-floating-nav=shown]_&]:top-36">
          <div className="flex flex-col gap-4">
            <SectionHeading id={headingId} className="text-4xl leading-[1.1] md:text-5xl">
              {area.name} solutions
            </SectionHeading>
            <p className="max-w-md text-base leading-7 text-muted-foreground">{area.description}</p>
          </div>
          {/* Below lg the cover is a thin band, so the first system stays close to the heading after a jump */}
          <div className="relative aspect-21/9 overflow-hidden rounded-lg border bg-muted lg:aspect-4/3">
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
            <li key={product.slug} className="border-t lg:first:border-t-0">
              <Link
                href={`/products/${product.slug}`}
                aria-labelledby={`${product.slug}-title`}
                aria-describedby={`${product.slug}-segment ${product.slug}-summary`}
                className="group flex cursor-pointer flex-col gap-3 py-7 transition-colors active:bg-accent/60 lg:px-4 lg:hover:bg-accent/50"
              >
                <div className="flex items-start justify-between gap-6">
                  <h3 id={`${product.slug}-title`} className="text-xl leading-7 font-medium tracking-[-0.01em]">
                    <KeepHyphenated>{product.title}</KeepHyphenated>
                  </h3>
                  <span className="flex shrink-0 items-center gap-4 pt-1">
                    {product.segment && (
                      <span id={`${product.slug}-segment`} className="text-sm text-muted-foreground">
                        {product.segment}
                      </span>
                    )}
                    <ArrowUpRight
                      className="size-5 text-muted-foreground transition-[translate,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
                      aria-hidden
                    />
                  </span>
                </div>
                <p id={`${product.slug}-summary`} className="max-w-2xl text-base leading-7 text-muted-foreground">
                  {product.summary}
                </p>
                <p className="text-sm leading-6 text-muted-foreground">
                  {featureLine(product.features.map((feature) => feature.title))}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
