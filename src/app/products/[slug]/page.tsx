import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Footer } from "@/src/components/ui/footer"
import { Navbar } from "@/src/components/ui/navbar"
import { getProductBySlug, productDetails } from "@/src/lib/data/product-details"
import CtaSection from "@/src/sections/home/cta-section"
import ProductDeliverySection from "@/src/sections/products/product-delivery-section"
import ProductFeaturesSection from "@/src/sections/products/product-features-section"
import ProductHeroSection from "@/src/sections/products/product-hero-section"
import ProductMediaSection from "@/src/sections/products/product-media-section"
import RelatedProductsSection from "@/src/sections/products/related-products-section"

type Props = { params: Promise<{ slug: string }> }

// All 13 product pages are generated at build time; unknown slugs 404
export const dynamicParams = false

export function generateStaticParams() {
  return productDetails.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug)
  if (!product) return {}
  return {
    title: `${product.title} | Tensor Security Asia Pacific`,
    description: product.summary,
  }
}

export default async function ProductPage({ params }: Props) {
  const product = getProductBySlug((await params).slug)
  if (!product) notFound()

  return (
    <div className="overflow-x-clip">
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <ProductHeroSection product={product} />
        <ProductMediaSection product={product} />
        <ProductFeaturesSection product={product} />
        <RelatedProductsSection product={product} />
        <ProductDeliverySection />
        <CtaSection product={{ slug: product.slug, title: product.title }} />
      </main>
      <Footer />
    </div>
  )
}
