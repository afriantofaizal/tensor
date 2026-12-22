"use client"

import { useEffect, useState } from "react"

import { cn } from "@/src/lib/utils"
import { SolutionAreaLink } from "@/src/sections/solutions/solution-area-link"

/**
 * Bar that sticks while the visitor reads the area sections: shows which area is in view and jumps between them.
 * It drops below the floating site navbar whenever that bar slides in (see data-floating-nav in navbar.tsx).
 */
export default function SolutionAreaNav({ areas }: { areas: { id: string; name: string }[] }) {
  const [active, setActive] = useState<string | null>(null)
  // Hidden while the hero's table of contents is on screen, so the same four links never show twice
  const [tocVisible, setTocVisible] = useState(true)

  useEffect(() => {
    const toc = document.getElementById("solutions-toc")
    if (!toc) return
    const observer = new IntersectionObserver(([entry]) => setTocVisible(entry.isIntersecting))
    observer.observe(toc)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = areas
      .map((area) => document.getElementById(area.id))
      .filter((section): section is HTMLElement => section !== null)
    // A section counts as "in view" when it crosses a band just above the middle of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [areas])

  return (
    <nav
      aria-label="Jump to solution area"
      inert={tocVisible}
      className={cn(
        "sticky top-0 z-40 border-b bg-background px-6 transition-[top,opacity] duration-300 ease-out motion-reduce:transition-none md:px-8 lg:px-12 xl:px-24",
        // Below the floating navbar while it is shown; the strip above fills the gap so content never shows through
        "[html[data-floating-nav=shown]_&]:top-19 [html[data-floating-nav=shown]_&]:before:absolute [html[data-floating-nav=shown]_&]:before:inset-x-0 [html[data-floating-nav=shown]_&]:before:bottom-full [html[data-floating-nav=shown]_&]:before:h-19 [html[data-floating-nav=shown]_&]:before:bg-background",
        tocVisible && "opacity-0",
      )}
    >
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {areas.map((area) => (
          <li key={area.id}>
            <SolutionAreaLink
              targetId={area.id}
              aria-current={active === area.id ? "location" : undefined}
              className="relative inline-flex h-12 cursor-pointer items-center px-3 text-sm whitespace-nowrap text-foreground/75 transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-brand after:transition-transform after:duration-200 hover:text-foreground aria-[current=location]:font-medium aria-[current=location]:text-foreground aria-[current=location]:after:scale-x-100 motion-reduce:after:transition-none first:pl-0 first:after:left-0"
            >
              {area.name}
            </SolutionAreaLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
