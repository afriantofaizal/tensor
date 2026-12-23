import type { ProductDetail } from "@/src/lib/data/product-details"

/** Heading on the left, features as rows on the right: reads like a spec sheet and never leaves an empty cell */
export default function ProductFeaturesSection({ product }: { product: ProductDetail }) {
  return (
    <section aria-labelledby="features-heading" className="px-6 pt-16 pb-20 md:px-8 lg:px-12 lg:pt-20 lg:pb-28 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-10">
        {/* The full description lives here, next to the features it introduces; the hero carries the one-line summary */}
        <div className="lg:col-span-4">
          <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:transition-[top] lg:duration-300 lg:ease-out motion-reduce:transition-none lg:[html[data-floating-nav=shown]_&]:top-36">
            <h2 id="features-heading" className="text-2xl leading-8 font-semibold tracking-[-0.6px]">
              Key features
            </h2>
            <p className="max-w-prose text-sm leading-6 text-muted-foreground">{product.description}</p>
          </div>
        </div>
        <ul className="lg:col-span-8">
          {product.features.map((feature) => (
            <li
              key={feature.title}
              className="grid gap-1 border-t py-5 sm:grid-cols-8 sm:gap-6 sm:py-6"
            >
              <h3 className="text-base leading-6 font-medium sm:col-span-3">{feature.title}</h3>
              <p className="max-w-prose text-sm leading-6 text-muted-foreground sm:col-span-5">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
