import Image from "next/image"

import type { ProductDetail } from "@/src/lib/data/product-details"

export default function ProductMediaSection({ product }: { product: ProductDetail }) {
  return (
    <section className="px-6 md:px-8 lg:px-12 xl:px-24">
      {/* Greyscale by default, full colour on hover, as in the Figma "Product Image" component */}
      <div className="group relative mx-auto aspect-845/557 w-full max-w-211.25 overflow-hidden rounded-lg">
        <Image
          src={product.image}
          alt={product.title}
          fill
          priority
          sizes="(min-width: 900px) 845px, 100vw"
          placeholder="blur"
          className="object-cover grayscale transition-[filter] duration-500 ease-out group-hover:grayscale-0 motion-reduce:transition-none"
        />
        {/* Lower half fades into the page so the image sits on the background */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-background" />
      </div>
    </section>
  )
}
