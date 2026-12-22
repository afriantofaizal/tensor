import Link from "next/link"
import { ArrowDown } from "lucide-react"

import { KeepHyphenated } from "@/src/components/ui/keep-hyphenated"
import { SectionHeading } from "@/src/components/ui/section-heading"
import type { SolutionArea } from "@/src/lib/data/solution-catalog"
import { requirementLinks } from "@/src/lib/data/solutions"
import { SolutionAreaLink } from "@/src/sections/solutions/solution-area-link"

/** Page intro plus a table of contents: every area and every system, so a requirement maps to a product in one click */
export default function SolutionsHeroSection({ areas }: { areas: SolutionArea[] }) {
  const total = areas.reduce((sum, area) => sum + area.products.length, 0)

  return (
    <section aria-labelledby="solutions-heading" className="px-6 pt-36 pb-20 md:px-8 lg:px-12 lg:pt-44 xl:px-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 lg:gap-20">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-baseline-last lg:gap-10">
          <SectionHeading as="h1" id="solutions-heading" className="text-5xl leading-[1.02] md:text-6xl lg:col-span-7 lg:text-7xl">
            Security solutions
          </SectionHeading>
          <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg lg:col-span-5">
            {areas.length} solution areas and {total} systems, from identity checks at the door to day-and-night
            observation. We supply, install and support every one of them.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-10">
          <h2 id="requirements-heading" className="shrink-0 text-base font-medium">
            Find by requirement
          </h2>
          <ul aria-labelledby="requirements-heading" className="flex flex-wrap gap-2">
            {requirementLinks.map((requirement) => (
              <li key={requirement.href}>
                <Link
                  href={requirement.href}
                  className="inline-flex min-h-10 items-center rounded-full border px-4 text-sm transition-colors hover:border-foreground/30 hover:bg-accent sm:min-h-9"
                >
                  {requirement.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <nav id="solutions-toc" aria-label="Solution areas and systems">
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area) => (
              <li key={area.id} className="flex flex-col border-t">
                <SolutionAreaLink
                  targetId={area.id}
                  className="group flex cursor-pointer items-start justify-between gap-4 py-5"
                >
                  <span className="flex flex-col gap-1">
                    <span className="text-lg font-medium transition-colors group-hover:text-brand-text">{area.name}</span>
                    <span className="text-sm text-muted-foreground">{area.scope}</span>
                    <span className="text-sm text-muted-foreground">
                      {area.products.length} {area.products.length === 1 ? "system" : "systems"}
                    </span>
                  </span>
                  <ArrowDown
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
                    aria-hidden
                  />
                </SolutionAreaLink>
                <ul className="flex flex-col sm:gap-2">
                  {area.products.map((product) => (
                    <li key={product.slug}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="block py-2.5 text-sm leading-5 text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline sm:py-1"
                      >
                        <KeepHyphenated>{product.title}</KeepHyphenated>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
