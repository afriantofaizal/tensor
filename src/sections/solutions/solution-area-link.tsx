"use client"

import type { ComponentProps, MouseEvent } from "react"

/**
 * In-page link to a solution area. Glides to the section (jumps when the visitor prefers reduced motion),
 * keeps the hash in the URL, and moves keyboard focus to the section it lands on.
 */
export function SolutionAreaLink({ targetId, onClick, ...props }: ComponentProps<"a"> & { targetId: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const target = document.getElementById(targetId)
    if (!target) return

    event.preventDefault()
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" })
    target.focus({ preventScroll: true })
    window.history.pushState(null, "", `#${targetId}`)
  }

  return <a href={`#${targetId}`} onClick={handleClick} {...props} />
}
