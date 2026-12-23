import Image from "next/image"

import type { ProductDetail } from "@/src/lib/data/product-details"

export default function ProductMediaSection({ product }: { product: ProductDetail }) {
  return (
    <section className="px-6 md:px-8 lg:px-12 xl:px-24">
      {/* Always in colour: this is the product itself, and touch screens have no hover to reveal it */}
      <div className="relative mx-auto aspect-845/557 w-full max-w-211.25 overflow-hidden rounded-lg">
        <Image
          src={product.image}
          // The H1 directly above already names the product; repeating it would make screen readers say it twice
          alt=""
          fill
          priority
          sizes="(min-width: 900px) 845px, 100vw"
          placeholder="blur"
          className="object-cover"
        />
        {/* Lower half fades into the page so the image sits on the background */}
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-background" />
      </div>
    </section>
  )
}
