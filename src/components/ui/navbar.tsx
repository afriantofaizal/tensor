"use client"

import * as React from "react"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import assets from "@/src/assets/assets"
import { Button } from "@/src/components/ui/button"
import { MobileNav } from "@/src/components/ui/mobile-nav"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/src/components/ui/navigation-menu"
import { ThemeToggle } from "@/src/components/ui/theme-toggle"
import { products } from "@/src/lib/data/products"
import { solutions } from "@/src/lib/data/solutions"
import { cn } from "@/src/lib/utils"

// Simple logo component for the navbar
const Logo = () => {
  return (
    <Image
      src={assets.logo_tensor}
      alt="Tensor Security Asia Pacific"
      height={24}
      loading="eager"
    />
  )
}

// Hamburger icon component
const HamburgerIcon = ({ className, ...props }: React.SVGAttributes<SVGElement>) => (
  <svg
    aria-label="Menu"
    className={cn("pointer-events-none", className)}
    fill="none"
    height={16}
    role="img"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width={16}
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
      d="M4 12L20 12"
    />
    <path
      className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
      d="M4 12H20"
    />
    <path
      className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
      d="M4 12H20"
    />
  </svg>
)

const productCount = products.reduce((sum, group) => sum + group.items.length, 0)

// Desktop "Products" dropdown panel: one column per product group plus a card linking to Solutions
const ProductsPanel = ({ pathname }: { pathname: string }) => (
  <div className="grid w-[min(72rem,calc(100vw-4rem))] grid-cols-[2fr_2fr_1fr] gap-4 p-4">
    {products.map(({ group, icon: Icon, items }) => (
      <div key={group} className="text-sm">
        <div className="mb-6 flex items-center gap-2">
          <Icon className="size-4" aria-hidden />
          <h4 className="font-semibold">{group}</h4>
        </div>
        <ul className="space-y-3">
          {items.map(({ title, href }) => (
            <li key={href}>
              <NavigationMenuLink asChild className="p-0 text-muted-foreground duration-150 hover:text-foreground">
                <Link href={href} aria-current={pathname === href ? "page" : undefined} className="aria-[current=page]:text-foreground">
                  {title}
                </Link>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </div>
    ))}

    {/* Points to the full catalogue grouped by solution area */}
    <div className="flex flex-col rounded-lg border bg-muted p-4">
      <Image
        src={assets.product_6}
        alt=""
        sizes="16rem"
        className="mb-4 h-32 w-full rounded-sm object-cover"
      />
      <h4 className="font-semibold leading-tight">Browse by solution area</h4>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">
        {solutions.length} areas and {productCount} systems, from biometric recognition to EO/IR observation.
      </p>
      <Button asChild className="mt-auto w-full">
        <NavigationMenuLink asChild>
          <Link href="/solutions">View solutions</Link>
        </NavigationMenuLink>
      </Button>
    </div>
  </div>
)

// Types
export interface NavbarNavLink {
  href: string
  label: string
  active?: boolean
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  logoHref?: string
  navigationLinks?: NavbarNavLink[]
}

// Default navigation links. Home is reached through the logo.
const defaultNavigationLinks: NavbarNavLink[] = [
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  (
    {
      className,
      logo = <Logo />,
      logoHref = "/",
      navigationLinks = defaultNavigationLinks,
      ...props
    },
    ref,
  ) => {
    const pathname = usePathname()
    // "top": the header sits at the top of the page and scrolls away with it.
    // "float": once the page has scrolled past it, a floating bar slides in whenever the user scrolls up.
    const [mode, setMode] = useState<"top" | "float">("top")
    const [shown, setShown] = useState(false)
    // Enables the slide transition one frame after entering "float", so the switch itself never animates
    const [animate, setAnimate] = useState(false)

    useEffect(() => {
      let lastY = window.scrollY
      const handleScroll = () => {
        const y = window.scrollY
        const delta = y - lastY
        lastY = y
        if (y <= 0) {
          setMode("top")
          setAnimate(false)
          return
        }
        if (y > 120) setMode("float")
        if (delta < -4) setShown(true)
        else if (delta > 4) setShown(false)
      }
      handleScroll()
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
      if (mode !== "float") return
      const frame = requestAnimationFrame(() => setAnimate(true))
      return () => cancelAnimationFrame(frame)
    }, [mode])

    const floating = mode === "float"

    // Lets page-level sticky elements (e.g. the Solutions area bar) sit below the floating bar while it is shown
    useEffect(() => {
      const root = document.documentElement
      root.dataset.floatingNav = floating && shown ? "shown" : "hidden"
      return () => {
        delete root.dataset.floatingNav
      }
    }, [floating, shown])
    const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

    // Products sits right after Solutions
    const [leadingLinks, trailingLinks] = [navigationLinks.slice(0, 1), navigationLinks.slice(1)]

    const renderDesktopLink = ({ href, label }: NavbarNavLink) => (
      <NavigationMenuItem key={href}>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}>
            {label}
          </Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    )

    return (
      <header
        ref={ref}
        className={cn(
          "inset-x-0 top-0 z-50 w-full [&_*]:no-underline",
          floating ? "fixed px-3 pt-3" : "absolute",
          floating && !shown && "-translate-y-[calc(100%+1rem)]",
          animate && "transition-transform duration-300 ease-out motion-reduce:transition-none",
          className,
        )}
        {...props}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4",
            floating
              ? "h-14 max-w-6xl rounded-xl border bg-background px-4 shadow-lg shadow-black/5 md:px-5 dark:shadow-black/40"
              : "h-16 max-w-screen-2xl px-6 md:px-8 lg:px-12 xl:px-24",
          )}
        >
          <Link href={logoHref} aria-label="Tensor Security Asia Pacific home" className="text-2xl">
            {logo}
          </Link>

          <div className="flex items-center gap-3">
            {/* Desktop navigation */}
            {/* `static` lets the dropdown viewport position against the header instead of this menu */}
            <NavigationMenu className="static hidden md:flex">
              <NavigationMenuList className="gap-1">
                {leadingLinks.map(renderDesktopLink)}
                <NavigationMenuItem value="products">
                  <NavigationMenuTrigger data-current={pathname.startsWith("/products/") || undefined}>
                    Products
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ProductsPanel pathname={pathname} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
                {trailingLinks.map(renderDesktopLink)}
              </NavigationMenuList>
            </NavigationMenu>

            <ThemeToggle start="top-right" />

            {/* Mobile navigation */}
            <div className="md:hidden">
              <MobileNav
                logo={logo}
                leadingLinks={leadingLinks}
                trailingLinks={trailingLinks}
                trigger={
                  <Button size="icon" variant="ghost" className="group size-9" aria-label="Open menu">
                    <HamburgerIcon />
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </header>
    )
  },
)

Navbar.displayName = "Navbar"

export { Logo, HamburgerIcon }

// Demo
export function Demo() {
  return (
    <div className="fixed inset-0">
      <Navbar />
    </div>
  )
}
