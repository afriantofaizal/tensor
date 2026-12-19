"use client"

import { useEffect, useRef } from "react"

/**
 * Plays a muted background video only when the visitor hasn't asked for reduced motion,
 * and follows changes to that setting while the page is open.
 */
export function useAmbientVideo<T extends HTMLVideoElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      if (query.matches) video.pause()
      else video.play().catch(() => {})
    }
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  return ref
}
