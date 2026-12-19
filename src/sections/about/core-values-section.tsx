import { Clock, HeartHandshake, Leaf, Lightbulb, Medal, SearchCheck, type LucideIcon } from "lucide-react"

import { GradientHeading } from "@/src/components/ui/section-heading"

interface CoreValue {
  icon: LucideIcon
  title: string
  description: string
}

const coreValues: CoreValue[] = [
  { icon: HeartHandshake, title: "Customer-first", description: "Every system starts from your site and your requirements" },
  { icon: SearchCheck, title: "Transparency", description: "We believe in open communication and honesty" },
  { icon: Medal, title: "Reputation", description: "Upholding our good name through every action" },
  { icon: Leaf, title: "Sustainability", description: "Prioritizing environmentally friendly practices" },
  { icon: Lightbulb, title: "Always improving", description: "Encourage creative thinking for future solutions" },
  // TODO: confirm the support hours with the client before launch
  { icon: Clock, title: "24/7 support", description: "Help is available around the clock after installation" },
]

export default function CoreValuesSection() {
  return (
    <section
      aria-labelledby="core-values-heading"
      className="px-6 pt-20 pb-16 md:px-8 lg:px-12 lg:pt-42.25 lg:pb-25 xl:px-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <GradientHeading id="core-values-heading" className="text-4xl leading-[1.2] tracking-[-1.25px] md:text-5xl">
          Core values
        </GradientHeading>
        <p className="text-base leading-7 text-muted-foreground">
          Raising service standards and providing innovative technologies that support security and effective
          operations.
        </p>
      </div>

      <ul className="mx-auto mt-16 grid w-full max-w-256.75 gap-8 sm:grid-cols-2 lg:mt-25 lg:grid-cols-3 lg:gap-y-14">
        {coreValues.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-4 rounded-xl border-r border-b border-orange-500 p-6">
            <span className="flex shrink-0 p-1">
              <Icon className="size-5 text-muted-foreground" aria-hidden />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
