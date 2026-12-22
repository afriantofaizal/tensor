import * as React from "react"

import { cn } from "@/src/lib/utils"

/**
 * Display heading role used across the site: Archivo semi-condensed, solid foreground,
 * tight tracking and balanced line breaks. Size and leading are set per use.
 */
export function SectionHeading({
  as: Comp = "h2",
  className,
  ...props
}: React.ComponentProps<"h2"> & { as?: "h1" | "h2" | "h3" }) {
  return (
    <Comp
      className={cn("font-display font-semibold tracking-[-0.02em] text-balance text-foreground", className)}
      {...props}
    />
  )
}
