import { productDetails, type ProductDetail } from "@/src/lib/data/product-details"
import { products } from "@/src/lib/data/products"
import { solutions, type Solution } from "@/src/lib/data/solutions"

/** Government or Enterprise, as the navbar and footer group the products */
const segmentBySlug = new Map(
  products.flatMap(({ group, items }) => items.map(({ href }) => [href.replace("/products/", ""), group] as const)),
)

export interface CatalogProduct extends ProductDetail {
  segment?: string
}

export interface SolutionArea extends Pick<Solution, "id" | "name" | "description" | "scope" | "cover"> {
  products: CatalogProduct[]
}

/**
 * The four solution areas with every product page that belongs to them.
 * Membership comes from each product page's own solution label, so all 13 products are covered.
 */
export const solutionCatalog: SolutionArea[] = solutions.map(({ id, name, description, scope, cover }) => ({
  id,
  name,
  description,
  scope,
  cover,
  products: productDetails
    .filter((product) => product.solution === `${name} solutions`)
    .map((product) => ({ ...product, segment: segmentBySlug.get(product.slug) })),
}))
