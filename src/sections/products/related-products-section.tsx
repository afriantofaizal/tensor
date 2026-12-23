import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { getRelatedProducts, type ProductDetail } from "@/src/lib/data/product-details"
import { solutionCatalog } from "@/src/lib/data/solution-catalog"

/** For a product that is alone in its area (EO/IR): the other areas, so the page never ends in a dead end */
function OtherSolutionAreas({ product }: { product: ProductDetail }) {
  const others = solutionCatalog.filter((area) => `${area.name} solutions` !== product.solution)

  return (
    <section aria-labelledby="related-heading" className="px-6 pb-10 md:px-8 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-7xl border-t pt-12 lg:pt-16">
        <h2 id="related-heading" className="mb-8 text-2xl leading-8 font-semibold tracking-[-0.6px]">
          Other solution areas
        </h2>
        <ul className="grid gap-x-10 sm:grid-cols-3">
          {others.map((area) => (
            <li key={area.id} className="border-t">
              <Link
                href={`/solutions#${area.id}`}
                className="group flex items-start justify-between gap-4 py-5"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-lg font-medium transition-colors group-hover:text-brand-text">{area.name}</span>
                  <span className="text-sm text-muted-foreground">{area.scope}</span>
                  <span className="text-sm text-muted-foreground">
                    {area.products.length} {area.products.length === 1 ? "system" : "systems"}
                  </span>
                </span>
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function RelatedProductsSection({ product }: { product: ProductDetail }) {
  const related = getRelatedProducts(product)
  if (related.length === 0) return <OtherSolutionAreas product={product} />

  return (
    <section aria-labelledby="related-heading" className="px-6 pb-10 md:px-8 lg:px-12 xl:px-24">
      <div className="mx-auto max-w-7xl border-t pt-12 lg:pt-16">
        <h2 id="related-heading" className="mb-8 text-2xl leading-8 font-semibold tracking-[-0.6px]">
          More {product.solution.toLowerCase()}
        </h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/products/${item.slug}`}
                aria-labelledby={`related-${item.slug}-title`}
                aria-describedby={`related-${item.slug}-summary`}
                className="group relative isolate block aspect-370/270 overflow-hidden rounded-lg border text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  className="-z-20 object-cover grayscale transition-[filter,scale] duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                />
                {/* Always-on fade keeps the title readable over the photo; deeper where the summary is always shown */}
                <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/30 via-45% to-transparent max-md:via-black/55 max-md:via-55% pointer-coarse:via-black/55 pointer-coarse:via-55%" />
                {/* Hover: blur and darken the photo so the description reads cleanly */}
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-black/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                />

                <span
                  aria-hidden
                  className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/15 opacity-0 backdrop-blur-md transition-[opacity,translate] duration-300 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                >
                  <ArrowRight className="size-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 flex flex-col p-5">
                  <h3 id={`related-${item.slug}-title`} className="text-lg leading-6 font-semibold text-balance">
                    {item.title}
                  </h3>
                  {/* Summary slides open under the title on hover (grid 0fr → 1fr). Small and touch screens have no
                      hover, so there it is always shown. */}
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] max-md:grid-rows-[1fr] pointer-coarse:grid-rows-[1fr] motion-reduce:transition-none">
                    <p
                      id={`related-${item.slug}-summary`}
                      className="line-clamp-3 min-h-0 overflow-hidden pt-0 text-sm leading-6 text-white/85 opacity-0 transition-[opacity,padding] duration-300 group-hover:pt-2 group-hover:opacity-100 group-focus-visible:pt-2 group-focus-visible:opacity-100 max-md:pt-2 max-md:opacity-100 pointer-coarse:pt-2 pointer-coarse:opacity-100"
                    >
                      {item.summary}
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
