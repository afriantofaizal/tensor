"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Pause, Play } from "lucide-react"

import { SectionHeading } from "@/src/components/ui/section-heading"
import { cn } from "@/src/lib/utils"

// TODO: confirm the steps and deliverables with the client before launch
const steps = [
  {
    title: "Consultation",
    description:
      "We start with what you need to protect, who uses the site, and the rules you have to meet. No commitment at this stage.",
    outcome: "A clear list of requirements",
  },
  {
    title: "Site survey",
    description:
      "Our engineers visit the site to map entrances, coverage, lighting and existing systems that the new setup has to work with.",
    outcome: "A survey of the site and its constraints",
  },
  {
    title: "System design",
    description:
      "We match proven systems to your requirements and propose a layout, so you can see what goes where before anything is installed.",
    outcome: "A proposed setup and equipment list",
  },
  {
    title: "Installation",
    description:
      "We install, configure and test every component on site, and hand over a system that is running and documented.",
    outcome: "A working, tested system",
  },
  {
    title: "Training and support",
    description:
      "Your team learns to operate the system day to day, and we stay on hand for maintenance and questions after go-live.",
    outcome: "A team that can run it, and someone to call",
  },
]

export default function ProcessSection() {
  const [active, setActive] = React.useState(0)
  // Bumped on every manual pick so the same step's timer restarts from zero
  const [run, setRun] = React.useState(0)
  const [inView, setInView] = React.useState(false)
  const [hoveringPanel, setHoveringPanel] = React.useState(false)
  // Keyboard users reading a step: hold the timer while focus is inside the stepper
  const [focusWithin, setFocusWithin] = React.useState(false)
  // Explicit pause from the visible control (WCAG 2.2.2 Pause, Stop, Hide)
  const [userPaused, setUserPaused] = React.useState(false)
  const sectionRef = React.useRef<HTMLElement>(null)
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([])
  const step = steps[active]
  const paused = !inView || hoveringPanel || focusWithin || userPaused

  // Only run the timer while the section is on screen
  React.useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const select = (index: number) => {
    setActive(index)
    setRun((r) => r + 1)
  }

  // The fill animation is the timer: when it ends, the next step opens (wrapping to the first)
  const advance = () => setActive((i) => (i + 1) % steps.length)

  // Arrow-key navigation between steps (WAI-ARIA tabs pattern)
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    if (!delta) return
    event.preventDefault()
    const next = (index + delta + steps.length) % steps.length
    select(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section ref={sectionRef} aria-labelledby="process-heading" className="px-6 py-20 md:px-8 lg:px-12 lg:py-30 xl:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end">
          <SectionHeading id="process-heading" className="text-4xl leading-[1.1] md:text-5xl">
            From first call to a running system
          </SectionHeading>
          <p className="max-w-xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            Five steps, the same team throughout. You always know what happens next and what you get at the end of
            each step.
          </p>
        </div>

        <div
          onFocus={(event) => {
            // The pause control itself shouldn't hold the timer, or "Resume" would appear to do nothing
            if (!(event.target as HTMLElement).closest("[data-autoplay-control]")) setFocusWithin(true)
            else setFocusWithin(false)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false)
          }}
        >
          {/* Stepper */}
          <div className="relative">
            <div aria-hidden className="absolute top-0 right-0 left-0 hidden h-px bg-border md:block" />
            <div role="tablist" aria-label="Project steps" className="grid gap-2 md:grid-cols-5 md:gap-0">
              {steps.map((item, index) => {
                const selected = index === active
                return (
                  <button
                    key={item.title}
                    ref={(el) => {
                      tabRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    id={`process-tab-${index}`}
                    aria-selected={selected}
                    aria-controls="process-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(index)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    className={cn(
                      "relative flex cursor-pointer items-baseline gap-3 border-l-2 py-3 pl-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:border-l-0 md:pt-6 md:pl-0",
                      selected ? "border-border text-foreground" : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {/* Orange line: full for finished steps, filling for the current one, none for steps ahead */}
                    {index <= active && (
                      <span
                        key={selected ? `${active}-${run}` : "done"}
                        aria-hidden
                        onAnimationEnd={selected ? advance : undefined}
                        style={selected ? { animationPlayState: paused ? "paused" : "running" } : undefined}
                        className={cn(
                          "absolute inset-y-0 -left-0.5 w-0.5 bg-brand md:inset-x-0 md:top-0 md:bottom-auto md:left-0 md:h-px md:w-auto",
                          selected && "motion-safe:animate-fill-y md:motion-safe:animate-fill-x",
                        )}
                      />
                    )}
                    <span className={cn("text-sm font-semibold tabular-nums", selected && "text-brand-text")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-semibold">{item.title}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active step */}
          <div
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active}`}
            onPointerEnter={() => setHoveringPanel(true)}
            onPointerLeave={() => setHoveringPanel(false)}
            className="relative mt-8 overflow-hidden rounded-2xl border bg-linear-to-br from-accent/60 to-transparent md:mt-12"
          >
            <div aria-hidden className="absolute inset-0 bg-grid opacity-60 mask-l-from-0% mask-l-to-70%" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative grid gap-8 p-6 md:p-12 lg:grid-cols-[auto_1fr] lg:gap-16"
              >
                <span
                  aria-hidden
                  className="font-brand text-8xl leading-none font-bold tracking-tighter text-transparent tabular-nums [-webkit-text-stroke:1.5px_var(--color-brand)] md:text-9xl"
                >
                  {String(active + 1).padStart(2, "0")}
                </span>
                <div className="flex max-w-2xl flex-col gap-4 self-end">
                  <h3 className="text-2xl leading-8 font-semibold tracking-[-0.6px]">{step.title}</h3>
                  <p className="text-base leading-7 text-muted-foreground">{step.description}</p>
                  <p className="text-sm font-semibold">
                    You get: <span className="font-normal text-muted-foreground">{step.outcome}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Auto-advance control; hidden when reduced motion already stops the timer */}
          <div className="mt-3 flex justify-end motion-reduce:hidden">
            <button
              type="button"
              data-autoplay-control
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Resume automatic steps" : "Pause automatic steps"}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {userPaused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
              <span aria-hidden>{userPaused ? "Resume" : "Pause"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
