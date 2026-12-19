import type { ProductDetail } from "@/src/lib/data/product-details"

export default function ProductFeaturesSection({ product }: { product: ProductDetail }) {
  return (
    <section aria-labelledby="features-heading" className="px-6 pt-16 pb-20 md:px-8 lg:px-12 lg:pt-20 lg:pb-28 xl:px-24">
      <div className="mx-auto max-w-265">
        <h2 id="features-heading" className="sr-only">
          Key features
        </h2>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {product.features.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-0.5">
              <h3 className="text-base leading-6 font-medium">{feature.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
