import * as React from "react"

import { cn } from "@/src/lib/utils"

/** Heading with the foreground → muted horizontal text gradient used across the site. */
export function GradientHeading({
  as: Comp = "h2",
  className,
  ...props
}: React.ComponentProps<"h2"> & { as?: "h1" | "h2" | "h3" }) {
  return (
    <Comp
      className={cn(
        "bg-linear-to-r from-foreground to-muted-foreground bg-clip-text font-semibold text-transparent",
        className,
      )}
      {...props}
    />
  )
}
