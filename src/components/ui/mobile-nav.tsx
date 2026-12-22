"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, X } from "lucide-react"

import { Button } from "@/src/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/src/components/ui/drawer"
import { products } from "@/src/lib/data/products"
import { cn } from "@/src/lib/utils"

export interface MobileNavLink {
  href: string
  label: string
}

interface MobileNavProps {
  logo: React.ReactNode
  /** Links rendered before the Products group (Home is the logo) */
  leadingLinks: MobileNavLink[]
  /** Links rendered after the Products group */
  trailingLinks: MobileNavLink[]
  trigger: React.ReactNode
}

const linkClass =
  "flex items-center justify-between rounded-lg px-3 py-3 text-base font-normal transition-colors hover:bg-accent focus-visible:bg-accent"

export function MobileNav({ logo, leadingLinks, trailingLinks, trigger }: MobileNavProps) {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const renderLink = ({ href, label }: MobileNavLink) => (
    <DrawerClose asChild key={href}>
      <Link
        href={href}
        aria-current={isActive(href) ? "page" : undefined}
        className={cn(linkClass, isActive(href) && "font-medium underline decoration-brand decoration-1 underline-offset-8")}
      >
        {label}
      </Link>
    </DrawerClose>
  )

  return (
    <Drawer>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>

      <DrawerContent className="h-dvh data-[vaul-drawer-direction=bottom]:max-h-dvh data-[vaul-drawer-direction=bottom]:rounded-t-none">
        <DrawerHeader className="flex-row items-center justify-between border-b px-6 py-3">
          <DrawerTitle asChild>
            <div className="text-2xl">
              {/* The logo is the way home, now that Home isn't a menu item */}
              <DrawerClose asChild>
                <Link href="/" aria-label="Tensor Security Asia Pacific home">
                  {logo}
                </Link>
              </DrawerClose>
            </div>
          </DrawerTitle>
          <DrawerDescription className="sr-only">Site navigation</DrawerDescription>
          <DrawerClose asChild>
            <Button size="icon" variant="ghost" aria-label="Close menu">
              <X className="size-5" />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          {leadingLinks.map(renderLink)}

          <Accordion type="single" collapsible>
            <AccordionItem value="products" className="border-none">
              <AccordionTrigger className={cn(linkClass, "hover:no-underline")}>
                Products
              </AccordionTrigger>

              <AccordionContent className="space-y-5 px-3 pb-2 pt-1">
                {products.map(({ group, icon: Icon, items }) => (
                  <section key={group}>
                    <h3 className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground">
                      <Icon className="size-4" aria-hidden />
                      {group}
                    </h3>

                    <ul className="border-l">
                      {items.map((item) => (
                        <li key={item.href}>
                          <DrawerClose asChild>
                            <Link
                              href={item.href}
                              aria-current={isActive(item.href) ? "page" : undefined}
                              className={cn(
                                "group -ml-px flex items-center justify-between gap-3 border-l border-transparent py-2 pl-4 pr-2 text-sm text-muted-foreground transition-colors hover:border-brand hover:text-foreground",
                                isActive(item.href) && "border-brand text-foreground",
                              )}
                            >
                              <span>{item.title}</span>
                              <ChevronRight
                                className="size-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                                aria-hidden
                              />
                            </Link>
                          </DrawerClose>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {trailingLinks.map(renderLink)}
        </nav>

      </DrawerContent>
    </Drawer>
  )
}
