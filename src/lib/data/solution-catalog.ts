import { productDetails, type ProductDetail } from "@/src/lib/data/product-details"
import { solutions, type Solution } from "@/src/lib/data/solutions"

export interface SolutionArea extends Pick<Solution, "id" | "name" | "description" | "cover"> {
  products: ProductDetail[]
}

/**
 * The four solution areas with every product page that belongs to them.
 * Membership comes from each product page's own solution label, so all 13 products are covered.
 */
export const solutionCatalog: SolutionArea[] = solutions.map(({ id, name, description, cover }) => ({
  id,
  name,
  description,
  cover,
  products: productDetails.filter((product) => product.solution === `${name} solutions`),
}))
