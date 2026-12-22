"use client"

import Link from "next/link"
import { Globe2, Headset, SlidersHorizontal, type LucideIcon } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { Button } from "@/src/components/ui/button"
import { Starfield } from "@/src/components/ui/starfield"

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

/** Word-by-word blur-in for the headline */
const blurVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(10px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: "easeOut" } },
}

// Brand oranges; kept at module scope so the shader isn't remounted on every render
const STAR_COLOR = "#FB923C"
const HAZE_COLORS = ["#F97316", "#F59E0B"]

const headline = "Smart way to secure your building"

const features: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Globe2, title: "Sourced worldwide", description: "Proven systems from global makers" },
  { icon: SlidersHorizontal, title: "Fitted to your site", description: "Configured to your operation" },
  { icon: Headset, title: "Supported after install", description: "Training and maintenance" },
]

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[max(42rem,100svh)] flex-col overflow-hidden">
      {/* Starfield follows the theme: glows on the dark page, tints the light one */}
      <Starfield
        aria-hidden
        className="absolute inset-0 -z-10"
        color={STAR_COLOR}
        hazeColors={HAZE_COLORS}
        fade="bottom"
      />

      <div className="flex flex-1 items-center px-6 pt-32 pb-12 md:px-8 lg:pt-40 lg:px-12 xl:px-24">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="max-w-3xl">
          <h1 className="mb-6 font-display text-5xl leading-[1.02] font-bold tracking-[-0.025em] text-balance text-foreground md:text-6xl lg:text-7xl">
            {headline.split(" ").map((word, index) => (
              <motion.span key={index} className="inline-block" variants={blurVariants}>
                {word}&nbsp;
              </motion.span>
            ))}
          </h1>

          <motion.p variants={itemVariants} className="mb-10 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
            Biometric, surveillance and intelligence systems from proven global makers, fitted to your site and
            supported by our engineers.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="#solutions">See our solutions</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact us</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* What working with Tensor looks like */}
      <div className="px-6 pb-8 md:px-8 lg:px-12 xl:px-24">
        <div className="grid gap-6 border-t border-foreground/10 pt-6 lg:grid-cols-4 lg:gap-10">
          <p className="text-xl leading-7 font-semibold text-balance">Security technology partner since 2017</p>
          <ul className="grid gap-5 sm:grid-cols-3 lg:col-span-3 lg:gap-0 lg:divide-x lg:divide-foreground/10">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-center gap-4 lg:justify-center lg:px-6">
                <Icon className="size-5 shrink-0 text-brand-text" aria-hidden />
                <div>
                  <p className="text-base font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
