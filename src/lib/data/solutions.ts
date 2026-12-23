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
  /** Few-word scope shown under the area name in the Solutions table of contents */
  scope: string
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
      "Identify people by face or fingerprint: recognition against watch lists, entry to doors and gates, and staff time and attendance.",
    scope: "Face and fingerprint identification",
    icons: [scanEye, fingerprint, scanFace],
    cover: assets.product_10,
    products: productsFor("Biometric"),
  },
  {
    id: "intelligence",
    name: "Intelligence",
    description:
      "Get more out of video and site records: image enhancement, video analytics, visitor registration and inventory tracking.",
    scope: "Video analysis and site records",
    icons: [brainCircuit, searchCode, hatGlasses],
    cover: assets.product_3,
    products: productsFor("Intelligence"),
  },
  {
    id: "surveillance",
    name: "Surveillance",
    description:
      "Watch and respond across a site: CCTV, number plate recognition, indoor movement tracking, and fire and disaster alerts.",
    scope: "Monitoring, tracking and alerts",
    icons: [cctv, webcam, userSearch],
    cover: assets.product_6,
    products: productsFor("Surveillance"),
  },
  {
    id: "eo-ir",
    name: "EO/IR",
    description:
      "Electro-optical and infrared (EO/IR) observation: visible and thermal views for perimeter watch and reconnaissance, day and night.",
    scope: "Electro-optical and infrared observation",
    icons: [binoculars, telescope, aperture],
    cover: assets.product_13,
    products: productsFor("EO/IR"),
  },
]

export interface RequirementLink {
  label: string
  href: string
}

/** Common requests mapped to the system that answers them, for the Solutions page */
export const requirementLinks: RequirementLink[] = [
  { label: "Recognize faces", href: "/products/biometric-recognition" },
  { label: "Control doors and gates", href: "/products/access-control" },
  { label: "Read number plates", href: "/products/automatic-number-plate-recognition" },
  { label: "Register visitors", href: "/products/digital-visitor-registration" },
  { label: "Track staff attendance", href: "/products/biometric-time-attendance" },
  { label: "Observe at night", href: "/products/eo-ir-multi-sensor-observation" },
  { label: "Detect fire and smoke", href: "/products/fire-disaster-alert" },
  { label: "Track stock", href: "/products/inventory-management" },
]

/** The solution area a product belongs to, from its label such as "Biometric solutions" */
export const solutionForLabel = (label: string) => solutions.find((solution) => `${solution.name} solutions` === label)

/** Contact form link that names the product, so the enquiry arrives with its context */
export const enquiryHref = (slug: string) => `/contact?product=${encodeURIComponent(slug)}`
