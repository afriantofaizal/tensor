import type { StaticImageData } from "next/image"

import assets from "@/src/assets/assets"
import { productDetails } from "@/src/lib/data/product-details"

import aperture from "@/src/assets/icons/solutions/aperture.svg"
import binoculars from "@/src/assets/icons/solutions/binoculars.svg"
import brainCircuit from "@/src/assets/icons/solutions/brain-circuit.svg"
import cctv from "@/src/assets/icons/solutions/cctv.svg"
import fingerprint from "@/src/assets/icons/solutions/fingerprint.svg"
import hatGlasses from "@/src/assets/icons/solutions/hat-glasses.svg"
import scanEye from "@/src/assets/icons/solutions/scan-eye.svg"
import scanFace from "@/src/assets/icons/solutions/scan-face.svg"
import searchCode from "@/src/assets/icons/solutions/search-code.svg"
import telescope from "@/src/assets/icons/solutions/telescope.svg"
import userSearch from "@/src/assets/icons/solutions/user-search.svg"
import webcam from "@/src/assets/icons/solutions/webcam.svg"

export interface SolutionProduct {
  title: string
  href: string
}

/** Products come from product-details, so every page groups them the same way. */
const productsFor = (name: string): SolutionProduct[] =>
  productDetails
    .filter((product) => product.solution === `${name} solutions`)
    .map((product) => ({ title: product.title, href: `/products/${product.slug}` }))

export interface Solution {
  id: string
  /** Short name, e.g. "Biometric" → "Biometric solutions" */
  name: string
  description: string
  /** Decorative icon trio: large (grey gradient), medium + small (orange gradient) */
  icons: [StaticImageData, StaticImageData, StaticImageData]
  /** Background for the home explorer panel */
  cover: StaticImageData
  products: SolutionProduct[]
}

export const solutions: Solution[] = [
  {
    id: "biometric",
    name: "Biometric",
    description:
      "Advanced biometric authentication with fingerprint, facial recognition, and multimodal technology.",
    icons: [scanEye, fingerprint, scanFace],
    cover: assets.product_10,
    products: productsFor("Biometric"),
  },
  {
    id: "intelligence",
    name: "Intelligence",
    description:
      "A powerful analytics system that transforms data into insights for decision making of intelligences.",
    icons: [brainCircuit, searchCode, hatGlasses],
    cover: assets.product_3,
    products: productsFor("Intelligence"),
  },
  {
    id: "surveillance",
    name: "Surveillance",
    description:
      "An integrated surveillance solution that delivers real-time monitoring and reliable security.",
    icons: [cctv, webcam, userSearch],
    cover: assets.product_6,
    products: productsFor("Surveillance"),
  },
  {
    id: "eo-ir",
    name: "EO/IR",
    description:
      "Advanced EO/IR (Electro-Optical and Infrared) solutions for surveillance, reconnaissance and precision awareness.",
    icons: [binoculars, telescope, aperture],
    cover: assets.product_13,
    products: productsFor("EO/IR"),
  },
]
