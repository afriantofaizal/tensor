import { Landmark, Building2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface ProductGroup {
  group: string
  icon: LucideIcon
  items: {
    title: string
    href: string
  }[]
}

export const products: ProductGroup[] = [
  {
    group: "Government",
    icon: Landmark,
    items: [
      { title: "Biometric Recognition and Detection Analysis System", href: "/products/biometric-recognition" },
      { title: "Image Enhancement and Forensic Analysis", href: "/products/image-enhancement" },
      { title: "Analytic Video for Real-Time Threat Detection", href: "/products/analytic-video" },
      { title: "Automatic Number Plate Recognition System", href: "/products/automatic-number-plate-recognition" },
      { title: "CCTV Surveillance and Video Analytics", href: "/products/cctv-surveillance" },
      { title: "EO/IR Multi-Sensor Observation Systems", href: "/products/eo-ir-multi-sensor-observation" },
    ],
  },
  {
    group: "Enterprise",
    icon: Building2,
    items: [
      { title: "CCTV Monitoring System with Threat Detection", href: "/products/cctv-monitoring" },
      { title: "Area Movement Tracking System", href: "/products/area-movement-tracking" },
      { title: "Access Control for Enhanced Real-Time Security", href: "/products/access-control" },
      { title: "Digital Visitor Registration System", href: "/products/digital-visitor-registration" },
      { title: "Biometric Time and Attendance Systems", href: "/products/biometric-time-attendance" },
      { title: "Inventory Management and Monitoring System", href: "/products/inventory-management" },
      { title: "Fire Disaster Alert System", href: "/products/fire-disaster-alert" },
    ],
  },
]
