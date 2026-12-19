import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { getRelatedProducts, type ProductDetail } from "@/src/lib/data/product-details"

export default function RelatedProductsSection({ product }: { product: ProductDetail }) {
  const related = getRelatedProducts(product)
  if (related.length === 0) return null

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
                className="group relative isolate block aspect-370/270 overflow-hidden rounded-lg border text-white focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:outline-none"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  className="-z-20 object-cover grayscale transition-[filter,scale] duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none"
                />
                {/* Always-on fade keeps the title readable over the photo */}
                <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/30 via-45% to-transparent" />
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
                  <h3 className="text-lg leading-6 font-semibold text-balance">{item.title}</h3>
                  {/* Description slides open under the title (grid 0fr → 1fr), capped at three lines */}
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
                    <p className="line-clamp-3 min-h-0 overflow-hidden pt-0 text-sm leading-6 text-white/80 opacity-0 transition-[opacity,padding] duration-300 group-hover:pt-2 group-hover:opacity-100 group-focus-visible:pt-2 group-focus-visible:opacity-100">
                      {item.description}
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
