import type { StaticImageData } from "next/image"

import assets from "@/src/assets/assets"
import accessControl from "@/src/assets/solutions/access-control.jpg"
import biometricRecognition from "@/src/assets/solutions/biometric-recognition.jpg"
import biometricTimeAttendance from "@/src/assets/solutions/biometric-time-attendance.jpg"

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
  image: StaticImageData
}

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
    products: [
      {
        title: "Biometric recognition and enhanced detection analysis",
        href: "/products/biometric-recognition",
        image: biometricRecognition,
      },
      {
        title: "Employee time and attendance system with biometric technology",
        href: "/products/biometric-time-attendance",
        image: biometricTimeAttendance,
      },
      {
        title: "Access control for real-time security and operational efficiency",
        href: "/products/access-control",
        image: accessControl,
      },
    ],
  },
  {
    id: "intelligence",
    name: "Intelligence",
    description:
      "A powerful analytics system that transforms data into insights for decision making of intelligences.",
    icons: [brainCircuit, searchCode, hatGlasses],
    cover: assets.product_3,
    products: [
      {
        title: "Image enhancement and forensic analysis",
        href: "/products/image-enhancement",
        image: assets.product_2,
      },
      {
        title: "Analytic video for real-time threat detection",
        href: "/products/analytic-video",
        image: assets.product_3,
      },
      {
        title: "Area movement tracking system",
        href: "/products/area-movement-tracking",
        image: assets.product_7,
      },
    ],
  },
  {
    id: "surveillance",
    name: "Surveillance",
    description:
      "An integrated surveillance solution that delivers real-time monitoring and reliable security.",
    icons: [cctv, webcam, userSearch],
    cover: assets.product_6,
    products: [
      {
        title: "CCTV surveillance and video analytics",
        href: "/products/cctv-surveillance",
        image: assets.product_5,
      },
      {
        title: "CCTV monitoring system with threat detection",
        href: "/products/cctv-monitoring",
        image: assets.product_6,
      },
      {
        title: "Automatic number plate recognition system",
        href: "/products/automatic-number-plate-recognition",
        image: assets.product_4,
      },
    ],
  },
  {
    id: "eo-ir",
    name: "EO/IR",
    description:
      "Advanced EO/IR (Electro-Optical and Infrared) solutions for surveillance, reconnaissance and precision awareness.",
    icons: [binoculars, telescope, aperture],
    cover: assets.product_13,
    products: [
      {
        title: "EO/IR Multi-Sensor Observation Systems",
        href: "/products/eo-ir-multi-sensor-observation",
        image: assets.product_13,
      },
    ],
  },
]
