import { GradientHeading } from "@/src/components/ui/section-heading"
import type { ProductDetail } from "@/src/lib/data/product-details"

export default function ProductHeroSection({ product }: { product: ProductDetail }) {
  return (
    <section className="px-6 pt-36 pb-16 md:px-8 lg:px-12 lg:pt-40 lg:pb-20 xl:px-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <p className="bg-linear-to-b from-orange-400 to-orange-600 bg-clip-text text-sm leading-6 font-medium text-transparent">
            {product.solution}
          </p>
          <GradientHeading
            as="h1"
            className="max-w-2xl text-4xl leading-[1.3] tracking-[-1.25px] text-balance md:text-5xl md:leading-[1.4]"
          >
            {product.title}
          </GradientHeading>
        </div>
        <p className="text-base leading-7 text-foreground/90">{product.description}</p>
      </div>
    </section>
  )
}
