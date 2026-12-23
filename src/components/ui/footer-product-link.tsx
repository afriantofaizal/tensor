"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { KeepHyphenated } from "@/src/components/ui/keep-hyphenated"

/** Footer product link that marks the product page you are on */
export function FooterProductLink({ href, children }: { href: string; children: string }) {
  const current = usePathname() === href

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className="block py-1 text-sm leading-5 text-muted-foreground transition-colors duration-150 hover:text-brand-text focus-visible:text-brand-text aria-[current=page]:text-foreground"
    >
      <KeepHyphenated>{children}</KeepHyphenated>
    </Link>
  )
}
