import { ArrowDown } from "lucide-react"

import { SectionHeading } from "@/src/components/ui/section-heading"
import type { SolutionArea } from "@/src/lib/data/solution-catalog"
import { SolutionAreaLink } from "@/src/sections/solutions/solution-area-link"

/** Page intro plus an index of the four areas, so visitors can jump straight to the one they need */
export default function SolutionsHeroSection({ areas }: { areas: SolutionArea[] }) {
  const total = areas.reduce((sum, area) => sum + area.products.length, 0)

  return (
    <section aria-labelledby="solutions-heading" className="px-6 pt-36 pb-16 md:px-8 lg:px-12 lg:pt-44 lg:pb-16 xl:px-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:gap-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SectionHeading as="h1" id="solutions-heading" className="text-5xl leading-[1.02] md:text-6xl lg:col-span-7 lg:text-7xl">
            Security solutions
          </SectionHeading>
          <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg lg:col-span-5">
            {areas.length} solution areas and {total} systems, from identity checks at the door to day-and-night
            observation. We supply, install and support every one of them.
          </p>
        </div>

        <nav aria-label="Solution areas">
          <ul className="grid border-t sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => (
              <li key={area.id} className="border-b lg:border-b-0 lg:[&:not(:last-child)]:border-r sm:max-lg:odd:border-r">
                <SolutionAreaLink
                  targetId={area.id}
                  className="group flex min-h-24 cursor-pointer items-start justify-between gap-4 px-1 py-5 transition-colors hover:bg-accent/60 sm:px-5 lg:min-h-28"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-medium">{area.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {area.products.length} {area.products.length === 1 ? "system" : "systems"}
                    </span>
                  </span>
                  <ArrowDown
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
                    aria-hidden
                  />
                </SolutionAreaLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
