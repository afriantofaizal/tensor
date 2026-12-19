"use client"

import { motion } from "framer-motion"

import { GradientHeading } from "@/src/components/ui/section-heading"
import { fadeUp, stagger } from "@/src/lib/motion"
import { useAmbientVideo } from "@/src/lib/use-ambient-video"

export default function AboutHeroSection() {
  const videoRef = useAmbientVideo()

  return (
    <section className="relative">
      {/* Navbar is fixed (h-16), so offset the 400px intro block below it */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="flex min-h-116 flex-col items-center justify-center gap-5 px-6 pt-16 text-center md:px-8"
      >
        <motion.div variants={fadeUp}>
          <GradientHeading
            as="h1"
            className="max-w-3xl bg-linear-to-b text-4xl leading-[1.4] tracking-[-1.25px] text-balance md:text-5xl"
          >
            Elevating the pace of operations with technology
          </GradientHeading>
        </motion.div>
        <motion.p variants={fadeUp} className="max-w-3xl text-base leading-7 text-muted-foreground">
          We help our clients reach their targets and raise the standard of service they deliver.
        </motion.p>
      </motion.div>

      <div className="relative h-90 overflow-hidden md:h-130 lg:h-162.5">
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/about-poster.jpg"
          aria-hidden
        >
          <source src="/videos/about.webm" type="video/webm" />
        </video>
        {/* Blend the video into the page above and the card below; a light blur softens its detail, as on Contact */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-b from-background from-15% via-transparent via-60% to-background dark:from-0% dark:via-40%"
        />
      </div>
    </section>
  )
}
