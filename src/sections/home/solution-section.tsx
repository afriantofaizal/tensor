import Image from "next/image"

import { GradientHeading } from "@/src/components/ui/section-heading"
import { solutions, type Solution } from "@/src/lib/data/solutions"
import { cn } from "@/src/lib/utils"

const cardBase =
  "relative flex flex-col overflow-hidden rounded-xl border border-border/80 p-8 shadow-sm lg:h-92.5 lg:rounded-none"

/** Outer corners of the bento grid, in render order (intro, then each solution). */
const cornerClasses = ["lg:rounded-tl-xl", "lg:rounded-tr-xl", "lg:rounded-bl-xl", "", "lg:rounded-br-xl"]

/**
 * Three overlapping icons: a large grey one plus two tilted orange accents.
 * Coordinates come straight from the Figma group (253 × 134).
 */
function IconCluster({ icons, scanLine }: { icons: Solution["icons"]; scanLine?: boolean }) {
  const [large, medium, small] = icons
  const largeTop = scanLine ? "top-3.5" : "top-6"
  const smallTop = scanLine ? "top-21.75" : "top-24.25"

  return (
    <div aria-hidden className="relative h-33.5 w-63.25 shrink-0">
      <div className={cn("absolute left-0 size-25", largeTop)}>
        <Image src={large} alt="" className="size-full" />
        {scanLine && (
          <div className="absolute top-[47.5px] left-0 h-1.25 w-25 rounded-full bg-linear-to-r from-orange-400 to-orange-600" />
        )}
      </div>
      <div className="absolute top-0 left-32.5 flex size-16.5 items-center justify-center">
        <Image src={medium} alt="" className="size-14 -rotate-12" />
      </div>
      <div className={cn("absolute left-53.75 flex size-9.5 items-center justify-center", smallTop)}>
        <Image src={small} alt="" className="size-8 rotate-[11deg]" />
      </div>
    </div>
  )
}

function SolutionCard({ solution, index }: { solution: Solution; index: number }) {
  // The first card sits beside the intro and puts its icons below the text
  const iconsFirst = index > 0

  return (
    <article
      className={cn(
        cardBase,
        "items-center justify-between gap-10 bg-background",
        cornerClasses[index + 1],
      )}
    >
      {iconsFirst && <IconCluster icons={solution.icons} />}
      <div className="flex w-full flex-col gap-3">
        <h3 className="text-xl leading-7 font-semibold tracking-[-0.5px]">{solution.name} solutions</h3>
        <p className="text-sm leading-6 text-muted-foreground">{solution.description}</p>
      </div>
      {!iconsFirst && <IconCluster icons={solution.icons} scanLine />}
    </article>
  )
}

export default function SolutionSection() {
  return (
    <section id="solutions" className="scroll-mt-16 px-6 py-20 md:px-8 lg:px-12 lg:py-30 xl:px-24">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
        {/* Intro */}
        <div
          className={cn(
            cardBase,
            "justify-center gap-8 bg-linear-to-l from-transparent to-accent lg:col-span-2",
            cornerClasses[0],
          )}
        >
          <GradientHeading className="text-4xl leading-tight md:text-5xl text-balance">
            We will provide all solutions for your needs
          </GradientHeading>
          <p className="text-sm leading-6 text-muted-foreground">
            End-to-end security solutions that ensure system integrity, protect sensitive data, and provide
            peace of mind for your organization. We provide e-procurement, telecommunications equipment and
            devices, computer consulting, goods and services procurement, and management consulting.
          </p>
        </div>

        {solutions.map((solution, index) => (
          <SolutionCard key={solution.id} solution={solution} index={index} />
        ))}
      </div>
    </section>
  )
}
