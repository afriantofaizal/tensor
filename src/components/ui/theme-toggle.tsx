"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

import {
  ThemeToggleButton,
  useThemeTransition,
  type ThemeToggleButtonProps,
} from "@/src/components/ui/theme-toggle-button"
import { cn } from "@/src/lib/utils"

const noopSubscribe = () => () => {}

type ThemeToggleProps = Pick<ThemeToggleButtonProps, "start" | "variant" | "className">

/** Light/dark switch wired to next-themes, with the animated view transition. */
export function ThemeToggle({ start = "top-right", variant = "circle-blur", className }: ThemeToggleProps) {
  // false during SSR and hydration, true afterwards; avoids a hydration mismatch since the theme is client-only
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false)
  const { resolvedTheme, setTheme } = useTheme()
  const { startTransition } = useThemeTransition()

  if (!mounted) return <span aria-hidden className={cn("inline-block size-9", className)} />

  const isDark = resolvedTheme === "dark"

  return (
    <ThemeToggleButton
      theme={isDark ? "dark" : "light"}
      onClick={() => startTransition(() => setTheme(isDark ? "light" : "dark"))}
      variant={variant}
      start={start}
      className={className}
    />
  )
}
