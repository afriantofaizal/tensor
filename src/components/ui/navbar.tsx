"use client"

import * as React from "react"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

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
import { cn } from "@/src/lib/utils"

// Simple logo component for the navbar
const Logo = () => {
  return (
    <Image
      src={assets.logo_tensor}
      alt="tensor logo"
      height={24}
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

// Desktop "Products" dropdown panel: one column per product group plus a featured card
const ProductsPanel = () => (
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
              <NavigationMenuLink asChild className="p-0 text-muted-foreground duration-150 hover:text-orange-400">
                <Link href={href}>{title}</Link>
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </div>
    ))}

    <div className="rounded-lg border bg-muted p-4">
      <Image
        src={assets.building}
        alt="Building Safety and Security Management System"
        className="mb-4 h-32 w-full rounded-sm object-cover"
      />
      <h4 className="mb-4 leading-tight font-bold">Building Safety and Security Management System</h4>
      <Button asChild className="w-full">
        <Link href="/contact">Contact us</Link>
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

// Default navigation links
const defaultNavigationLinks: NavbarNavLink[] = [
  { href: '/', label: 'Home' },
  { href: "/about", label: 'About Us' },
  { href: '/contact', label: 'Contact' },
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
    const [scrolled, setScrolled] = useState(false)

    // Transparent at the top, filled once the user scrolls into the content
    useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 16)
      handleScroll()
      window.addEventListener("scroll", handleScroll, { passive: true })
      return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    // Products sits right after the first link (Home)
    const [leadingLinks, trailingLinks] = [navigationLinks.slice(0, 1), navigationLinks.slice(1)]

    const renderDesktopLink = ({ href, label }: NavbarNavLink) => (
      <NavigationMenuItem key={href}>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href={href}>{label}</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    )

    return (
      <header
        ref={ref}
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full border-b px-6 transition-colors duration-300 md:px-8 lg:px-12 xl:px-24 [&_*]:no-underline",
          scrolled ? "border-border/50" : "border-transparent",
          className,
        )}
        {...props}
      >
        {/* Solid background fades in on scroll */}
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 bg-background transition-opacity duration-300 ease-out",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4">
          <Link href={logoHref} aria-label="Home" className="text-2xl">
            {logo}
          </Link>

          <div className="flex items-center gap-3">
            {/* Desktop navigation */}
            {/* `static` lets the dropdown viewport position against the header instead of this menu */}
            <NavigationMenu className="static hidden md:flex">
              <NavigationMenuList className="gap-1">
                {leadingLinks.map(renderDesktopLink)}
                <NavigationMenuItem value="products">
                  <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ProductsPanel />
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
